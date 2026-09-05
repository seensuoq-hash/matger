-- Security hardening: restrict RLS policies and add explicit restrictive policies

-- ===== USER_ROLES: explicit restrictive policies =====
-- Drop the overly broad FOR ALL policy and replace with granular policies
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;

-- Only existing admins can grant/revoke roles. Regular users cannot self-promote.
CREATE POLICY "Admins can view all roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert roles"
  ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update roles"
  ON public.user_roles FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete roles"
  ON public.user_roles FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Users can still view their own role (for client-side gating UX)
CREATE POLICY "Users can view own role"
  ON public.user_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

-- ===== COUPONS: hide from anonymous users =====
-- Coupons should not be publicly listable. Validation must go through an RPC.
DROP POLICY IF EXISTS "Anyone can view active coupons" ON public.coupons;
CREATE POLICY "Authenticated users can view active coupons"
  ON public.coupons FOR SELECT TO authenticated
  USING (active = true);

-- ===== NOTIFICATIONS: restrict to authenticated, scoped by target =====
DROP POLICY IF EXISTS "Anyone can view notifications" ON public.notifications;
CREATE POLICY "Users view their own notifications"
  ON public.notifications FOR SELECT TO authenticated
  USING (
    target = 'all'
    OR (target = 'user' AND user_id = auth.uid())
  );

-- ===== STORE_SETTINGS: restrict to authenticated, admin writes only =====
DROP POLICY IF EXISTS "Anyone can view store settings" ON public.store_settings;
CREATE POLICY "Authenticated users can view store settings"
  ON public.store_settings FOR SELECT TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can manage store settings" ON public.store_settings;
CREATE POLICY "Admins can manage store settings"
  ON public.store_settings FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== PRODUCTS: hide stock_qty and min_stock from anon =====
-- Create a public-facing view that excludes sensitive fields
CREATE OR REPLACE VIEW public.products_public AS
  SELECT
    id, name, sku, oem, brand, category_id, category,
    price, old_price, discount, rating, reviews_count,
    image_url, compat, in_stock, created_at, updated_at
  FROM public.products
  WHERE in_stock = true;

-- Grant SELECT on the view to anon and authenticated
GRANT SELECT ON public.products_public TO anon, authenticated;

-- ===== INDEXES for RLS performance =====
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON public.user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_user_id ON public.wishlist(user_id);
CREATE INDEX IF NOT EXISTS idx_product_reviews_product_id ON public.product_reviews(product_id);

-- ===== Restrict has_role function to service_role only =====
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, app_role) FROM authenticated, anon, public;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, app_role) TO service_role;

-- ===== CHECK constraint: coupon discount must be in valid range =====
ALTER TABLE public.coupons
  ADD CONSTRAINT coupons_discount_value_check
  CHECK (
    (discount_type = 'percentage' AND discount_value > 0 AND discount_value <= 100)
    OR (discount_type = 'fixed' AND discount_value > 0)
  ) NOT VALID;

-- ===== UNIQUE constraint on order_number =====
ALTER TABLE public.orders
  ADD CONSTRAINT orders_order_number_unique UNIQUE (order_number) NOT VALID;
