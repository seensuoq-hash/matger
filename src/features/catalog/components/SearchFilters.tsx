import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { priceRanges } from "./searchTypes";

interface SearchFiltersProps {
  categories: any[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  selectedPrice: number | null;
  onSelectPrice: (index: number | null) => void;
  inStockOnly: boolean;
  onToggleInStock: (val: boolean) => void;
  totalProductsCount: number;
  products: any[];
  activeFiltersCount: number;
  onResetFilters: () => void;
  isMobileDrawer?: boolean;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedPrice,
  onSelectPrice,
  inStockOnly,
  onToggleInStock,
  totalProductsCount,
  products,
  activeFiltersCount,
  onResetFilters,
  isMobileDrawer = false,
}) => {
  if (isMobileDrawer) {
    return (
      <div className="md:hidden bg-card border-b border-border px-4 py-3 space-y-3 animate-fade-in-up" dir="rtl">
        <div>
          <p className="text-xs font-bold text-muted-foreground mb-2">القسم</p>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => onSelectCategory("")}
              className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition-all ${
                !selectedCategory ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              الكل
            </button>
            {categories.map((cat: any) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition-all ${
                  selectedCategory === cat.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold text-muted-foreground mb-2">السعر (SAR)</p>
          <div className="flex flex-wrap gap-1.5">
            {priceRanges.map((range, i) => (
              <button
                key={i}
                onClick={() => onSelectPrice(selectedPrice === i ? null : i)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition-all ${
                  selectedPrice === i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-muted-foreground">متوفر فقط</span>
          <button
            onClick={() => onToggleInStock(!inStockOnly)}
            className={`w-10 h-5 rounded-full transition-all relative ${inStockOnly ? "bg-primary" : "bg-muted"}`}
          >
            <span
              className={`absolute top-0.5 w-4 h-4 bg-card rounded-full shadow transition-all ${
                inStockOnly ? "right-0.5" : "right-[calc(100%-1.125rem)]"
              }`}
            />
          </button>
        </div>

        {activeFiltersCount > 0 && (
          <button onClick={onResetFilters} className="text-xs text-destructive font-semibold">
            مسح جميع الفلاتر
          </button>
        )}
      </div>
    );
  }

  return (
    <aside className="hidden md:block md:col-span-3 space-y-5 sticky top-24 bg-card border border-border rounded-xl p-5 shadow-sm">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-bold text-foreground">تصفية النتائج</h3>
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={onResetFilters}
            className="text-xs text-destructive hover:underline font-semibold"
          >
            إعادة ضبط
          </button>
        )}
      </div>

      {/* In Stock Toggle */}
      <div className="flex items-center justify-between py-2 border-b border-border">
        <span className="text-xs font-semibold text-foreground">القطع المتوفرة بالمخزون فقط</span>
        <button
          onClick={() => onToggleInStock(!inStockOnly)}
          className={`w-9 h-5 rounded-full transition-all relative ${inStockOnly ? "bg-primary" : "bg-muted"}`}
        >
          <span
            className={`absolute top-0.5 w-4 h-4 bg-card rounded-full shadow transition-all ${
              inStockOnly ? "right-0.5" : "right-[calc(100%-1.125rem)]"
            }`}
          />
        </button>
      </div>

      {/* Categories Filter */}
      <div className="space-y-2.5 pb-3 border-b border-border">
        <p className="text-xs font-bold text-foreground">الأقسام والفئات</p>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          <button
            onClick={() => onSelectCategory("")}
            className={`w-full text-right text-xs py-1.5 px-2 rounded-lg transition-colors flex items-center justify-between ${
              !selectedCategory ? "bg-primary/10 text-primary font-bold" : "text-muted-foreground hover:bg-muted"
            }`}
          >
            <span>جميع الأقسام</span>
            <span className="text-[10px] opacity-70">({totalProductsCount})</span>
          </button>
          {categories.map((cat: any) => {
            const count = products.filter((p) => p.category === cat.name).length;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`w-full text-right text-xs py-1.5 px-2 rounded-lg transition-colors flex items-center justify-between ${
                  selectedCategory === cat.id ? "bg-primary/10 text-primary font-bold" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span className="text-[10px] opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Ranges Filter */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold text-foreground">نطاق السعر (SAR)</p>
        <div className="space-y-1.5">
          {priceRanges.map((range, i) => (
            <button
              key={i}
              onClick={() => onSelectPrice(selectedPrice === i ? null : i)}
              className={`w-full text-right text-xs py-1.5 px-2 rounded-lg transition-colors flex items-center justify-between ${
                selectedPrice === i ? "bg-primary/10 text-primary font-bold" : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <span>{range.label}</span>
              <span className="text-[10px] opacity-60">ريال</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SearchFilters;
