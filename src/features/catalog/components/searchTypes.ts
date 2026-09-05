export interface PriceRange {
  label: string;
  min: number;
  max: number;
}

export const priceRanges: PriceRange[] = [
  { label: "أقل من 50", min: 0, max: 50 },
  { label: "50 - 150", min: 50, max: 150 },
  { label: "150 - 300", min: 150, max: 300 },
  { label: "أكثر من 300", min: 300, max: 99999 },
];

export const sortOptions = [
  { label: "الأكثر صلة", value: "relevance" },
  { label: "السعر: الأقل أولاً", value: "price-asc" },
  { label: "السعر: الأعلى أولاً", value: "price-desc" },
  { label: "التقييم", value: "rating" },
  { label: "الأحدث", value: "newest" },
];
