-- Phase 1 security hardening (applied live 2026-12-01 via SQL editor; saved here so the repo matches the database).
-- Covers: C2 products_public, C1 order tracking by phone, C3 profile escalation, C6 public policies, H2/H6 privileges, C5 step A (storage listing/uploads).
-- Not included: C4 (auto-confirm trigger) and C5 step B (private buckets + signed URLs) are pending.

-- ===== part 01 =====
ALTER VIEW public.products_public SET (security_invoker = true);
REVOKE ALL ON public.products_public FROM anon, authenticated, public;
GRANT SELECT ON public.products_public TO anon, authenticated;

-- ===== part 02 =====
DROP FUNCTION IF EXISTS public.get_order_tracking(text);

CREATE OR REPLACE FUNCTION public.get_order_tracking(p_tracking_code text, p_phone text DEFAULT NULL)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_code text := upper(trim(coalesce(p_tracking_code, '')));
  v_in   text := right(regexp_replace(translate(coalesce(p_phone, ''), '٠١٢٣٤٥٦٧٨٩', '0123456789'), '\D', '', 'g'), 9);
  v_order record;
  v_timeline jsonb;
  v_items jsonb;
BEGIN
  IF v_code = '' THEN
    RETURN NULL;
  END IF;

  SELECT * INTO v_order FROM public.orders WHERE upper(order_number) = v_code LIMIT 1;

  IF NOT FOUND
     OR NOT (
       (auth.uid() IS NOT NULL AND v_order.user_id = auth.uid())
       OR public.has_role(auth.uid(), 'admin'::app_role)
       OR (length(v_in) >= 7
           AND right(regexp_replace(translate(v_order.phone, '٠١٢٣٤٥٦٧٨٩', '0123456789'), '\D', '', 'g'), 9) = v_in)
     )
  THEN
    PERFORM pg_sleep(0.5);
    RETURN NULL;
  END IF;

  SELECT jsonb_agg(jsonb_build_object('id', t.id, 'status', t.status, 'note', t.note, 'created_at', t.created_at) ORDER BY t.created_at ASC)
    INTO v_timeline FROM public.order_timeline t WHERE t.order_id = v_order.id;

  SELECT jsonb_agg(jsonb_build_object('id', it.id, 'product_name', it.product_name, 'sku', it.sku, 'qty', it.qty, 'price', it.price))
    INTO v_items FROM public.order_items it WHERE it.order_id = v_order.id;

  RETURN jsonb_build_object(
    'order', jsonb_build_object(
      'id', v_order.id, 'order_number', v_order.order_number, 'status', v_order.status,
      'payment_status', v_order.payment_status, 'payment_method', v_order.payment_method,
      'customer_name', v_order.customer_name, 'city', v_order.city, 'address', v_order.address,
      'notes', v_order.notes, 'subtotal', v_order.subtotal, 'delivery_fee', v_order.delivery_fee,
      'discount_amount', v_order.discount_amount, 'vat_amount', v_order.vat_amount, 'total', v_order.total,
      'created_at', v_order.created_at, 'updated_at', v_order.updated_at),
    'timeline', COALESCE(v_timeline, '[]'::jsonb),
    'items', COALESCE(v_items, '[]'::jsonb)
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.get_order_tracking(text, text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_order_tracking(text, text) TO anon, authenticated;

-- ===== part 03 =====
-- C3: stop self-escalation on profiles
CREATE OR REPLACE FUNCTION public.protect_profile_sensitive_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  -- Trusted callers: SQL editor / service role (no JWT user) and admins.
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin'::app_role) THEN
    RETURN NEW;
  END IF;

  IF TG_OP = 'INSERT' THEN
    NEW.customer_type := 'retail';
    NEW.status := 'نشط';
    NEW.loyalty_points := 0;
    RETURN NEW;
  END IF;

  NEW.loyalty_points := OLD.loyalty_points;

  -- A customer may only put their account into "pending review" (account upgrade request).
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    IF NOT (NEW.status = 'معلق' AND OLD.status IN ('نشط', 'معلق')) THEN
      NEW.status := OLD.status;
    END IF;
  END IF;

  -- A requested customer type only counts while the account is pending admin approval.
  IF NEW.customer_type IS DISTINCT FROM OLD.customer_type AND NEW.status <> 'معلق' THEN
    NEW.customer_type := OLD.customer_type;
  END IF;

  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS tr_protect_profile_sensitive_columns ON public.profiles;
CREATE TRIGGER tr_protect_profile_sensitive_columns
BEFORE INSERT OR UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.protect_profile_sensitive_columns();

REVOKE ALL ON FUNCTION public.protect_profile_sensitive_columns() FROM public, anon, authenticated;

-- Discounts only apply to approved (active) accounts.
DO $do$
DECLARE d text;
BEGIN
  d := pg_get_functiondef('public.create_order_securely(jsonb,text,text,text,text,text,text,text,text,text,text,text)'::regprocedure);
  IF position('SELECT customer_type INTO v_customer_type FROM public.profiles WHERE id = v_user_id;' IN d) = 0 THEN
    RAISE EXCEPTION 'pattern not found';
  END IF;
  d := replace(d, 'SELECT customer_type INTO v_customer_type FROM public.profiles WHERE id = v_user_id;',
    'SELECT CASE WHEN status = ''نشط'' THEN customer_type ELSE ''retail'' END INTO v_customer_type FROM public.profiles WHERE id = v_user_id;');
  EXECUTE d;
END
$do$;

-- ===== part 04 =====
-- C6: remove public-read / guest policies that exist only on the live DB
DROP POLICY IF EXISTS "Anyone can view active coupons" ON public.coupons;
DROP POLICY IF EXISTS "Anyone can view settings" ON public.store_settings;
DROP POLICY IF EXISTS "Users and guests can insert returns" ON public.returns;

-- ===== part 05 =====
-- H2: function execute privileges (least privilege)
DO $do$
DECLARE r record;
BEGIN
  FOR r IN SELECT p.oid::regprocedure AS sig, p.proname FROM pg_proc p WHERE p.pronamespace = 'public'::regnamespace LOOP
    EXECUTE format('REVOKE ALL ON FUNCTION %s FROM public, anon, authenticated', r.sig);
    IF r.proname IN ('has_role', 'validate_coupon', 'get_order_tracking') THEN
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO anon, authenticated', r.sig);
    ELSIF r.proname IN ('create_order_securely', 'is_admin', 'adjust_inventory', 'get_admin_dashboard_metrics', 'process_return_action') THEN
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO authenticated', r.sig);
    END IF;
  END LOOP;
END
$do$;
ALTER FUNCTION public.sync_product_stock_status() SET search_path = public;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE EXECUTE ON FUNCTIONS FROM public, anon;

-- H6: table privileges (RLS still decides which rows)
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon;
REVOKE TRUNCATE, REFERENCES, TRIGGER ON ALL TABLES IN SCHEMA public FROM authenticated;
GRANT SELECT ON public.products, public.products_public, public.categories, public.delivery_zones,
  public.exchange_rates, public.system_feature_flags, public.product_reviews TO anon;
GRANT INSERT ON public.quote_requests TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon;

-- ===== part 06 =====
-- C5 step A: stop public listing of storage objects; uploads must go to the caller's own folder.
DROP POLICY IF EXISTS "Public read product images" ON storage.objects;
DROP POLICY IF EXISTS "Anyone or authenticated can view receipts" ON storage.objects;
DROP POLICY IF EXISTS "Users and admins view documents" ON storage.objects;
DROP POLICY IF EXISTS "Users and admins view return photos" ON storage.objects;
DROP POLICY IF EXISTS "View quote photos" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload receipts" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload return photos" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload quote photos" ON storage.objects;

DROP POLICY IF EXISTS "Owner or admin read private files" ON storage.objects;
CREATE POLICY "Owner or admin read private files" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id IN ('receipts','documents','returns','quotes')
       AND ((storage.foldername(name))[1] = auth.uid()::text OR public.has_role(auth.uid(), 'admin'::app_role)));

DROP POLICY IF EXISTS "Upload receipts to own folder" ON storage.objects;
CREATE POLICY "Upload receipts to own folder" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'receipts' AND (storage.foldername(name))[1] = auth.uid()::text);
DROP POLICY IF EXISTS "Upload documents to own folder" ON storage.objects;
CREATE POLICY "Upload documents to own folder" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'documents' AND (storage.foldername(name))[1] = auth.uid()::text);
DROP POLICY IF EXISTS "Upload return photos to own folder" ON storage.objects;
CREATE POLICY "Upload return photos to own folder" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'returns' AND (storage.foldername(name))[1] = auth.uid()::text);
DROP POLICY IF EXISTS "Upload quote photos" ON storage.objects;
CREATE POLICY "Upload quote photos" ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'quotes' AND ((auth.uid() IS NULL AND (storage.foldername(name))[1] = 'quotes') OR (storage.foldername(name))[1] = auth.uid()::text));
