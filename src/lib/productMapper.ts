import type { Product } from "@/data/products";
import type { Database } from "@/integrations/supabase/types";

type ProductRow = Database["public"]["Tables"]["products"]["Row"];

/** Maps a DB products row to the Product type used across the UI. */
export function mapDbProduct(p: ProductRow): Product {
  return {
    id: p.id,
    name: p.name,
    sku: p.sku,
    oem: p.oem || "",
    brand: p.brand || "",
    category: p.category || "",
    category_id: p.category_id || undefined,
    price: Number(p.price) || 0,
    oldPrice: p.old_price ? Number(p.old_price) : undefined,
    discount: p.discount ?? undefined,
    rating: Number(p.rating) || 0,
    reviews: p.reviews_count || 0,
    image: p.image_url || "/placeholder.svg",
    extraImages: p.extra_images || [],
    compat: p.compat || [],
    inStock: p.in_stock ?? true,
  };
}
