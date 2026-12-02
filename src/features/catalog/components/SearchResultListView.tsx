import React from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";

interface SearchResultListViewProps {
  items: any[];
  onNavigate: (path: string) => void;
}

export const SearchResultListView: React.FC<SearchResultListViewProps> = ({
  items,
  onNavigate,
}) => {
  return (
    <div className="px-4 md:px-0 pb-6 space-y-3" dir="rtl">
      {items.map((item) => (
        <Link
          key={item.id}
          to={`/product/${item.id}`}
          className="bg-card rounded-xl border border-border shadow-sm p-4 flex gap-4 cursor-pointer hover:border-primary/50 transition-all items-center"
        >
          <div className="w-24 h-24 bg-secondary rounded-lg flex items-center justify-center shrink-0 relative">
            <img loading="lazy" decoding="async" src={item.image} alt={item.name} className="w-20 h-20 object-contain" />
            {item.discount && (
              <span className="absolute top-1 right-1 bg-destructive text-destructive-foreground text-[8px] font-bold px-1 py-0.5 rounded">
                -{item.discount}%
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm md:text-base font-bold text-foreground truncate">
              {item.name}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              OEM: {item.oem} | الشركة: {item.brand || "أصلية"}
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              <div className="flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-warning text-warning" />
                <span className="text-xs font-semibold">{item.rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">({item.reviews} تقييم)</span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  item.inStock
                    ? "text-success bg-success/10"
                    : "text-destructive bg-destructive/10"
                }`}
              >
                {item.inStock ? "متوفر بالمخزون" : "غير متوفر"}
              </span>
            </div>
          </div>
          <div className="text-left shrink-0">
            <span className="text-lg font-black text-foreground block">SAR {item.price}</span>
            {item.oldPrice && (
              <span className="text-xs text-muted-foreground line-through block">
                SAR {item.oldPrice}
              </span>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
};
