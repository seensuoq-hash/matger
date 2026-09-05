-- ============================================================================
-- Migration: 20260905140001_create_missing_rpcs.sql
-- Purpose: Create all RPC functions referenced by the application
-- ============================================================================

-- ===== 1. claim_admin_if_first =====
-- Atomically grant admin role to the first user if no admin exists yet.
-- Returns true if the role was granted, false otherwise.
CREATE OR REPLACE FUNCTION public.claim_admin_if_first()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_admin_count integer;
  v_caller uuid;
BEGIN
  v_caller := auth.uid();

  IF v_caller IS NULL THEN
    RETURN false;
  END IF;

  -- Use row lock to prevent race conditions between concurrent signups
  PERFORM 1 FROM public.user_roles WHERE role = 'admin' FOR UPDATE;

  SELECT COUNT(*) INTO v_admin_count
  FROM public.user_roles
  WHERE role = 'admin';

  IF v_admin_count > 0 THEN
    RETURN false;
  END IF;

  -- This is the first admin - grant the role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (v_caller, 'admin')
  ON CONFLICT (user_id, role) DO NOTHING;

  -- Log the action
  INSERT INTO public.activity_log (action, category, user_name, details)
  VALUES (
    'منح صلاحية المدير تلقائياً',
    'الأمان والصلاحيات',
    'النظام',
    'تم منح أول مستخدم مسجل صلاحية المدير تلقائياً'
  );

  RETURN true;
END;
$$;

GRANT EXECUTE ON FUNCTION public.claim_admin_if_first() TO authenticated;

-- ===== 2. get_admin_dashboard_metrics =====
-- Returns aggregated dashboard metrics in a single call.
CREATE OR REPLACE FUNCTION public.get_admin_dashboard_metrics()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_result jsonb;
  v_total_revenue numeric;
  v_total_orders integer;
  v_total_customers integer;
  v_total_products integer;
  v_sales_by_day jsonb;
  v_top_products jsonb;
  v_orders_by_status jsonb;
  v_sales_by_city jsonb;
BEGIN
  -- Only admins can call this
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Access denied: admin role required';
  END IF;

  -- Total revenue (excluding cancelled orders)
  SELECT COALESCE(SUM(total), 0) INTO v_total_revenue
  FROM public.orders
  WHERE status != 'ملغي';

  -- Total orders
  SELECT COUNT(*)::integer INTO v_total_orders FROM public.orders;

  -- Total customers
  SELECT COUNT(*)::integer INTO v_total_customers FROM public.profiles;

  -- Total products
  SELECT COUNT(*)::integer INTO v_total_products FROM public.products;

  -- Sales by day (last 7 days)
  SELECT COALESCE(jsonb_agg(day_data ORDER BY day_data->>'date'), '[]'::jsonb)
  INTO v_sales_by_day
  FROM (
    SELECT
      to_char(d::date, 'YYYY-MM-DD') AS date,
      to_char(d::date, 'Day') AS day_name,
      COALESCE(SUM(o.total), 0) AS sales,
      COUNT(o.id)::integer AS orders_count
    FROM generate_series(
      CURRENT_DATE - INTERVAL '6 days',
      CURRENT_DATE,
      '1 day'::interval
    ) AS d
    LEFT JOIN public.orders o
      ON date_trunc('day', o.created_at)::date = d::date
      AND o.status != 'ملغي'
    GROUP BY d::date
  ) AS day_data;

  -- Top 5 products by sales
  SELECT COALESCE(jsonb_agg(p ORDER BY p->>'revenue' DESC), '[]'::jsonb)
  INTO v_top_products
  FROM (
    SELECT
      oi.product_name,
      SUM(oi.qty)::integer AS total_sold,
      SUM(oi.qty * oi.price)::numeric AS revenue
    FROM public.order_items oi
    INNER JOIN public.orders o ON o.id = oi.order_id
    WHERE o.status != 'ملغي'
    GROUP BY oi.product_name
    ORDER BY revenue DESC
    LIMIT 5
  ) p;

  -- Orders by status
  SELECT COALESCE(jsonb_agg(s), '[]'::jsonb)
  INTO v_orders_by_status
  FROM (
    SELECT status, COUNT(*)::integer AS count
    FROM public.orders
    GROUP BY status
  ) s;

  -- Sales by city
  SELECT COALESCE(jsonb_agg(c), '[]'::jsonb)
  INTO v_sales_by_city
  FROM (
    SELECT
      city,
      COUNT(*)::integer AS orders_count,
      SUM(total)::numeric AS revenue
    FROM public.orders
    WHERE status != 'ملغي'
    GROUP BY city
    ORDER BY revenue DESC
    LIMIT 10
  ) c;

  -- Build result
  v_result := jsonb_build_object(
    'total_revenue', v_total_revenue,
    'total_orders', v_total_orders,
    'total_customers', v_total_customers,
    'total_products', v_total_products,
    'sales_by_day', v_sales_by_day,
    'top_products', v_top_products,
    'orders_by_status', v_orders_by_status,
    'sales_by_city', v_sales_by_city
  );

  RETURN v_result;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_admin_dashboard_metrics() TO authenticated;

-- ===== 3. process_return_action =====
-- Process a return: accept or reject, with optional inventory restoration.
CREATE OR REPLACE FUNCTION public.process_return_action(
  p_return_id uuid,
  p_action text,
  p_notes text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_return record;
  v_order_item record;
  v_new_status text;
BEGIN
  -- Only admins can process returns
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Access denied: admin role required';
  END IF;

  -- Validate action
  IF p_action NOT IN ('مقبول', 'مرفوض') THEN
    RAISE EXCEPTION 'Invalid action: %', p_action;
  END IF;

  -- Get return details
  SELECT * INTO v_return
  FROM public.returns
  WHERE id = p_return_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Return not found';
  END IF;

  IF v_return.status != 'جديد' THEN
    RAISE EXCEPTION 'Return already processed: %', v_return.status;
  END IF;

  v_new_status := p_action;

  -- Update return status
  UPDATE public.returns
  SET
    status = v_new_status,
    notes = COALESCE(p_notes, notes),
    updated_at = now()
  WHERE id = p_return_id;

  -- If accepted, restore inventory
  IF p_action = 'مقبول' AND v_return.order_id IS NOT NULL THEN
    -- Find the order item to restore stock
    SELECT * INTO v_order_item
    FROM public.order_items
    WHERE order_id = v_return.order_id
      AND product_name = v_return.product_name
    LIMIT 1;

    IF FOUND AND v_order_item.product_id IS NOT NULL THEN
      -- Update product stock
      UPDATE public.products
      SET stock_qty = stock_qty + v_order_item.qty
      WHERE id = v_order_item.product_id;

      -- Log inventory movement
      INSERT INTO public.inventory_movements (
        product_id,
        movement_type,
        quantity,
        reference_id,
        reference_type,
        notes,
        created_by
      ) VALUES (
        v_order_item.product_id,
        'return',
        v_order_item.qty,
        p_return_id,
        'return',
        'إرجاع مخزون من طلب إرجاع ' || v_return.return_number,
        auth.uid()
      );
    END IF;
  END IF;

  -- Log activity
  INSERT INTO public.activity_log (action, category, user_name, details)
  VALUES (
    CASE WHEN p_action = 'مقبول' THEN 'قبول مرتجع' ELSE 'رفض مرتجع' END,
    'المرتجعات',
    'المدير',
    format('تم %s طلب إرجاع %s', CASE WHEN p_action = 'مقبول' THEN 'قبول' ELSE 'رفض' END, v_return.return_number)
  );

  RETURN jsonb_build_object(
    'success', true,
    'return_id', p_return_id,
    'new_status', v_new_status,
    'inventory_restored', p_action = 'مقبول'
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.process_return_action(uuid, text, text) TO authenticated;

-- ===== 4. validate_coupon =====
-- Securely validate a coupon code (returns details without exposing all coupons).
CREATE OR REPLACE FUNCTION public.validate_coupon(p_code text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_coupon record;
BEGIN
  SELECT * INTO v_coupon
  FROM public.coupons
  WHERE code = upper(trim(p_code))
    AND active = true
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('valid', false, 'reason', 'coupon_not_found');
  END IF;

  IF v_coupon.expires_at IS NOT NULL AND v_coupon.expires_at < now() THEN
    RETURN jsonb_build_object('valid', false, 'reason', 'coupon_expired');
  END IF;

  IF v_coupon.max_uses > 0 AND v_coupon.used_count >= v_coupon.max_uses THEN
    RETURN jsonb_build_object('valid', false, 'reason', 'coupon_max_uses');
  END IF;

  RETURN jsonb_build_object(
    'valid', true,
    'code', v_coupon.code,
    'discount_type', v_coupon.discount_type,
    'discount_value', v_coupon.discount_value,
    'min_order', v_coupon.min_order,
    'description', v_coupon.description
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.validate_coupon(text) TO anon, authenticated;

-- ===== 5. increment_coupon_usage =====
-- Atomically increment the used_count when a coupon is applied to an order.
CREATE OR REPLACE FUNCTION public.increment_coupon_usage(p_code text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.coupons
  SET used_count = used_count + 1
  WHERE code = upper(trim(p_code))
    AND active = true
    AND (max_uses = 0 OR used_count < max_uses);

  RETURN FOUND;
END;
$$;

GRANT EXECUTE ON FUNCTION public.increment_coupon_usage(text) TO authenticated;

-- ===== 6. has_role =====
-- Update the has_role function to check for 'moderator' role as well.
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id
      AND (
        role = _role
        OR (_role = 'moderator'::app_role AND role = 'admin'::app_role)
      )
  );
$$;

GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO service_role, authenticated;