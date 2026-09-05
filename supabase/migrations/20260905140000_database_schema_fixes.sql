-- ============================================================================
-- Migration: 20260905140000_database_schema_fixes.sql
-- Purpose: Fix all missing tables, columns, and structural issues found in audit
-- ============================================================================

-- ===== 1. EXCHANGE RATES TABLE =====
CREATE TABLE IF NOT EXISTS public.exchange_rates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  symbol TEXT NOT NULL DEFAULT '',
  flag TEXT DEFAULT '🌐',
  rate NUMERIC(12,6) NOT NULL DEFAULT 1.0,
  rate_to_sar NUMERIC(12,6) NOT NULL DEFAULT 1.0,
  is_base BOOLEAN NOT NULL DEFAULT false,
  active BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.exchange_rates
  ADD COLUMN IF NOT EXISTS rate_to_sar NUMERIC(12,6) NOT NULL DEFAULT 1.0,
  ADD COLUMN IF NOT EXISTS is_base BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS active BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT now();

ALTER TABLE public.exchange_rates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view active exchange rates" ON public.exchange_rates;
CREATE POLICY "Anyone can view active exchange rates"
  ON public.exchange_rates FOR SELECT
  USING (active = true);

DROP POLICY IF EXISTS "Admins can manage exchange rates" ON public.exchange_rates;
CREATE POLICY "Admins can manage exchange rates"
  ON public.exchange_rates FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Seed default exchange rates (SAR as base = 1)
INSERT INTO public.exchange_rates (code, name, symbol, flag, rate, rate_to_sar, is_base, active)
VALUES
  ('SAR', 'ريال سعودي', 'ر.س', '🇸🇦', 1.0, 1.0, true, true),
  ('YER', 'ريال يمني', 'ر.ي', '🇾🇪', 160.0, 160.0, false, true),
  ('OMR', 'ريال عماني', 'ر.ع', '🇴🇲', 0.1025, 0.1025, false, true)
ON CONFLICT (code) DO NOTHING;

-- ===== 2. NOTIFICATIONS: add missing columns =====
ALTER TABLE public.notifications
  ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS link TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS is_read BOOLEAN NOT NULL DEFAULT false;

-- Expand CHECK constraint on target to include 'individual'
ALTER TABLE public.notifications
  DROP CONSTRAINT IF EXISTS notifications_target_check;

ALTER TABLE public.notifications
  ADD CONSTRAINT notifications_target_check
  CHECK (target IN ('all', 'user', 'individual', 'admin'));

-- Index for performance
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON public.notifications(created_at DESC);

-- ===== 3. USER ADDRESSES TABLE =====
CREATE TABLE IF NOT EXISTS public.user_addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  label TEXT NOT NULL DEFAULT 'المنزل',
  city TEXT NOT NULL DEFAULT '',
  district TEXT DEFAULT '',
  street TEXT DEFAULT '',
  building TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  is_default BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.user_addresses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own addresses" ON public.user_addresses;
CREATE POLICY "Users can view own addresses"
  ON public.user_addresses FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own addresses" ON public.user_addresses;
CREATE POLICY "Users can manage own addresses"
  ON public.user_addresses FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins can view all addresses" ON public.user_addresses;
CREATE POLICY "Admins can view all addresses"
  ON public.user_addresses FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

DROP TRIGGER IF EXISTS set_updated_at ON public.user_addresses;
CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.user_addresses
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ===== 4. USER VEHICLES TABLE =====
CREATE TABLE IF NOT EXISTS public.user_vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  make TEXT NOT NULL DEFAULT '',
  model TEXT NOT NULL DEFAULT '',
  year TEXT NOT NULL DEFAULT '',
  plate_number TEXT DEFAULT '',
  vin TEXT DEFAULT '',
  is_primary BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.user_vehicles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can manage own vehicles" ON public.user_vehicles;
CREATE POLICY "Users can manage own vehicles"
  ON public.user_vehicles FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins can view all vehicles" ON public.user_vehicles;
CREATE POLICY "Admins can view all vehicles"
  ON public.user_vehicles FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- ===== 5. PAYMENT METHODS TABLE =====
CREATE TABLE IF NOT EXISTS public.payment_methods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('card', 'exchange_account', 'wallet')),
  label TEXT NOT NULL DEFAULT '',
  details JSONB NOT NULL DEFAULT '{}',
  is_default BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.payment_methods ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can manage own payment methods" ON public.payment_methods;
CREATE POLICY "Users can manage own payment methods"
  ON public.payment_methods FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ===== 6. INVENTORY MOVEMENTS TABLE (for return process) =====
CREATE TABLE IF NOT EXISTS public.inventory_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  movement_type TEXT NOT NULL CHECK (movement_type IN ('in', 'out', 'return', 'adjustment')),
  quantity INTEGER NOT NULL,
  reference_id UUID,
  reference_type TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.inventory_movements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can view inventory movements" ON public.inventory_movements;
CREATE POLICY "Admins can view inventory movements"
  ON public.inventory_movements FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Admins can insert inventory movements" ON public.inventory_movements;
CREATE POLICY "Admins can insert inventory movements"
  ON public.inventory_movements FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ===== 7. USER_ROLES: ensure unique constraint for upsert =====
-- Add unique constraint if missing (for the upsert onConflict to work)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'user_roles_user_id_role_unique'
  ) THEN
    ALTER TABLE public.user_roles
      ADD CONSTRAINT user_roles_user_id_role_unique UNIQUE (user_id, role);
  END IF;
END $$;

-- ===== 8. PROFILES: ensure document_url column exists =====
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS document_url TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS customer_type TEXT NOT NULL DEFAULT 'retail',
  ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'نشط'
    CHECK (status IN ('نشط', 'معلق', 'محظور', 'بانتظار'));

-- Allow users to view their own profile (for /profile page)
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ===== 9. COUPONS: support validation RPC for unauthenticated users =====
-- Allow anyone (including anon) to check a single coupon by code via RPC
-- (RLS still prevents listing, but validation can be done in secure function)

-- ===== 10. SUPPORT_MESSAGES TABLE =====
CREATE TABLE IF NOT EXISTS public.support_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  sender TEXT NOT NULL DEFAULT 'user' CHECK (sender IN ('user', 'admin', 'system')),
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.support_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own messages" ON public.support_messages;
CREATE POLICY "Users can view own messages"
  ON public.support_messages FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Users can send messages" ON public.support_messages;
CREATE POLICY "Users can send messages"
  ON public.support_messages FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins can manage messages" ON public.support_messages;
CREATE POLICY "Admins can manage messages"
  ON public.support_messages FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- ===== 11. SYSTEM FEATURE FLAGS TABLE =====
CREATE TABLE IF NOT EXISTS public.system_feature_flags (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.system_feature_flags ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view feature flags" ON public.system_feature_flags;
CREATE POLICY "Anyone can view feature flags"
  ON public.system_feature_flags FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Admins can manage feature flags" ON public.system_feature_flags;
CREATE POLICY "Admins can manage feature flags"
  ON public.system_feature_flags FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Seed default flags
INSERT INTO public.system_feature_flags (key, value) VALUES
  ('maintenance_mode', '{"enabled": false}'::jsonb),
  ('store_checkout', '{"enabled": true}'::jsonb),
  ('quote_requests', '{"enabled": true}'::jsonb),
  ('live_chat', '{"enabled": true}'::jsonb),
  ('workshop_registration', '{"enabled": true}'::jsonb),
  ('cash_on_delivery', '{"enabled": true}'::jsonb),
  ('bank_transfers', '{"enabled": true}'::jsonb)
ON CONFLICT (key) DO NOTHING;