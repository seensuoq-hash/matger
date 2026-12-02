ALTER TABLE public.products ADD COLUMN IF NOT EXISTS extra_images text[] NOT NULL DEFAULT '{}';
