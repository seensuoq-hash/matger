import type { Product } from "@/data/products";

/** Maps a DB products row to the Product type used across the UI. */
export function mapDbProduct(p: any): Product {
  return {
    id: p.id,
    name: p.name,
    sku: p.sku,
    oem: p.oem || "",
    brand: p.brand || "",
    category: p.category || "",
    price: Number(p.price),
    oldPrice: p.old_price ? Number(p.old_price) : undefined,
    discount: p.discount || undefined,
    rating: Number(p.rating || 0),
    reviews: p.reviews_count || 0,
    image: p.image_url || "/placeholder.svg",
    compat: p.compat || [],
    inStock: p.in_stock ?? true,
  };
}
