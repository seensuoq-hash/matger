// Type definitions and reference catalog data only.
// Live product/category data is loaded from Supabase via useProducts/useCategories.

export interface Product {
  id: string;
  name: string;
  oem: string;
  sku: string;
  brand: string;
  category: string;
  category_id?: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  image: string;
  extraImages?: string[];
  compat: string[];
  inStock: boolean;
  isFavorite?: boolean;
}

export const vehicleMakes = [
  { id: "hyundai", name: "هيونداي", nameEn: "Hyundai", models: ["توسان", "سوناتا", "إلنترا", "أكسنت", "كريتا", "سانتافي"] },
  { id: "toyota", name: "تويوتا", nameEn: "Toyota", models: ["كامري", "كورولا", "هايلكس", "لاندكروزر", "راف فور", "يارس"] },
  { id: "kia", name: "كيا", nameEn: "Kia", models: ["سبورتاج", "سيراتو", "أوبتيما", "بيكانتو", "سورينتو", "سيلتوس"] },
  { id: "nissan", name: "نيسان", nameEn: "Nissan", models: ["صني", "باثفايندر", "إكستيرا", "نافارا", "سنترا", "التيما"] },
  { id: "honda", name: "هوندا", nameEn: "Honda", models: ["سيفيك", "أكورد", "CR-V", "سيتي", "HR-V"] },
  { id: "mitsubishi", name: "ميتسوبيشي", nameEn: "Mitsubishi", models: ["باجيرو", "لانسر", "آوتلاندر", "L200"] },
  { id: "suzuki", name: "سوزوكي", nameEn: "Suzuki", models: ["سويفت", "فيتارا", "جيمني", "سياز", "ألتو"] },
];

export const years = Array.from({ length: 15 }, (_, i) => (2026 - i).toString());
