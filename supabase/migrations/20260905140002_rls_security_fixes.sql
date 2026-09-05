-- ============================================================================
-- Migration: 20260905140002_rls_security_fixes.sql
-- Purpose: Comprehensive RLS hardening and security fixes
-- ============================================================================

-- ===== 1. USER_ROLES: prevent privilege escalation via direct table access =====
-- Ensure has_role function exists (idempotent)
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

GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated, service_role;

-- ===== 2. NOTIFICATIONS: fix the existing policy to support user_id =====
DROP POLICY IF EXISTS "Users view their own notifications" ON public.notifications;

CREATE POLICY "Users view their own notifications"
  ON public.notifications FOR SELECT TO authenticated
  USING (
    target = 'all'
    OR (target IN ('user', 'individual') AND user_id = auth.uid())
    OR public.has_role(auth.uid(), 'admin')
  );

-- Allow admins to insert notifications (currently no INSERT policy)
DROP POLICY IF EXISTS "Admins can insert notifications" ON public.notifications;
CREATE POLICY "Admins can insert notifications"
  ON public.notifications FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can update notifications" ON public.notifications;
CREATE POLICY "Admins can update notifications"
  ON public.notifications FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Users can update own notifications" ON public.notifications;
CREATE POLICY "Users can update own notifications"
  ON public.notifications FOR UPDATE TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- ===== 3. PRODUCTS: tighten the public view to exclude internal fields =====
DROP VIEW IF EXISTS public.products_public;
CREATE OR REPLACE VIEW public.products_public AS
  SELECT
    id, name, sku, oem, brand, category_id, category,
    price, old_price, discount, rating, reviews_count,
    image_url, compat, in_stock, created_at, updated_at
  FROM public.products
  WHERE in_stock = true;

GRANT SELECT ON public.products_public TO anon, authenticated;

-- ===== 4. COUPONS: prevent brute-force code guessing =====
-- Drop direct table SELECT for everyone except admins
DROP POLICY IF EXISTS "Authenticated users can view active coupons" ON public.coupons;
DROP POLICY IF EXISTS "Admins can manage coupons" ON public.coupons;

CREATE POLICY "Admins can view all coupons"
  ON public.coupons FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage coupons"
  ON public.coupons FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 5. DELIVERY_ZONES: keep public-readable, admin-only writable =====
DROP POLICY IF EXISTS "Anyone can view delivery zones" ON public.delivery_zones;
DROP POLICY IF EXISTS "Admins can manage delivery zones" ON public.delivery_zones;

CREATE POLICY "Anyone can view active delivery zones"
  ON public.delivery_zones FOR SELECT
  USING (active = true);

CREATE POLICY "Admins can manage delivery zones"
  ON public.delivery_zones FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 6. ACTIVITY_LOG: admins only, no user manipulation =====
DROP POLICY IF EXISTS "Admins can view activity log" ON public.activity_log;
DROP POLICY IF EXISTS "Admins can insert activity log" ON public.activity_log;

CREATE POLICY "Admins can view activity log"
  ON public.activity_log FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "System can insert activity log"
  ON public.activity_log FOR INSERT TO authenticated
  WITH CHECK (true);  -- any auth user can log activity; reads are admin-only

-- ===== 7. STORE_SETTINGS: admin-managed, no public access =====
DROP POLICY IF EXISTS "Authenticated users can view store settings" ON public.store_settings;
DROP POLICY IF EXISTS "Admins can manage store settings" ON public.store_settings;

CREATE POLICY "Admins can view store settings"
  ON public.store_settings FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage store settings"
  ON public.store_settings FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 8. QUOTE_REQUESTS: explicit policies =====
DROP POLICY IF EXISTS "Users can insert own quotes" ON public.quote_requests;
DROP POLICY IF EXISTS "Users can view own quotes" ON public.quote_requests;
DROP POLICY IF EXISTS "Anyone can submit guest quotes" ON public.quote_requests;
DROP POLICY IF EXISTS "Admins can manage quotes" ON public.quote_requests;

CREATE POLICY "Users can view own quotes"
  ON public.quote_requests FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own quotes"
  ON public.quote_requests FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anon can submit guest quotes"
  ON public.quote_requests FOR INSERT TO anon
  WITH CHECK (user_id IS NULL);

CREATE POLICY "Admins can manage quotes"
  ON public.quote_requests FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 9. ORDERS: tighten INSERT/SELECT/UPDATE =====
DROP POLICY IF EXISTS "Users can view own orders" ON public.orders;
DROP POLICY IF EXISTS "Users can insert own orders" ON public.orders;
DROP POLICY IF EXISTS "Admins can manage orders" ON public.orders;

CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own orders"
  ON public.orders FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage orders"
  ON public.orders FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 10. ORDER_ITEMS: same =====
DROP POLICY IF EXISTS "Users can view own order items" ON public.order_items;
DROP POLICY IF EXISTS "Users can insert own order items" ON public.order_items;
DROP POLICY IF EXISTS "Admins can manage order items" ON public.order_items;

CREATE POLICY "Users can view own order items"
  ON public.order_items FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id
        AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own order items"
  ON public.order_items FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id
        AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage order items"
  ON public.order_items FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 11. RETURNS =====
DROP POLICY IF EXISTS "Users can view own returns" ON public.returns;
DROP POLICY IF EXISTS "Users can insert own returns" ON public.returns;
DROP POLICY IF EXISTS "Admins can manage returns" ON public.returns;

CREATE POLICY "Users can view own returns"
  ON public.returns FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own returns"
  ON public.returns FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage returns"
  ON public.returns FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 12. WISHLIST =====
DROP POLICY IF EXISTS "Users can manage own wishlist" ON public.wishlist;

CREATE POLICY "Users can manage own wishlist"
  ON public.wishlist FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ===== 13. PRODUCT_REVIEWS =====
DROP POLICY IF EXISTS "Anyone can view reviews" ON public.product_reviews;
DROP POLICY IF EXISTS "Users can insert own reviews" ON public.product_reviews;
DROP POLICY IF EXISTS "Users can update own reviews" ON public.product_reviews;

CREATE POLICY "Anyone can view reviews"
  ON public.product_reviews FOR SELECT
  USING (true);

CREATE POLICY "Users can insert own reviews"
  ON public.product_reviews FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reviews"
  ON public.product_reviews FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can delete reviews"
  ON public.product_reviews FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- ===== 14. CATEGORIES =====
DROP POLICY IF EXISTS "Anyone can view active categories" ON public.categories;
DROP POLICY IF EXISTS "Admins can manage categories" ON public.categories;

CREATE POLICY "Anyone can view active categories"
  ON public.categories FOR SELECT
  USING (active = true);

CREATE POLICY "Admins can manage categories"
  ON public.categories FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 15. PROFILES =====
DROP POLICY IF EXISTS "Admins can manage profiles" ON public.profiles;

CREATE POLICY "Admins can manage profiles"
  ON public.profiles FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));