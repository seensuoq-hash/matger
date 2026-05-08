-- 1. Create quote_requests table for "طلب عرض سعر"
CREATE TABLE public.quote_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  vehicle_make TEXT NOT NULL DEFAULT '',
  vehicle_model TEXT NOT NULL DEFAULT '',
  vehicle_year TEXT NOT NULL DEFAULT '',
  part_name TEXT NOT NULL,
  oem TEXT DEFAULT '',
  qty INTEGER NOT NULL DEFAULT 1,
  notes TEXT DEFAULT '',
  photo_url TEXT,
  status TEXT NOT NULL DEFAULT 'جديد',
  admin_response TEXT,
  quoted_price NUMERIC,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own quotes" ON public.quote_requests FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own quotes" ON public.quote_requests FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Anyone can submit guest quotes" ON public.quote_requests FOR INSERT TO anon WITH CHECK (user_id IS NULL);
CREATE POLICY "Admins can manage quotes" ON public.quote_requests FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_quote_requests_updated_at BEFORE UPDATE ON public.quote_requests FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- 2. Clean all seeded/sample data so the app starts empty
DELETE FROM public.products;
DELETE FROM public.categories;
DELETE FROM public.delivery_zones;
DELETE FROM public.coupons;
DELETE FROM public.notifications;
DELETE FROM public.activity_log;
DELETE FROM public.store_settings;