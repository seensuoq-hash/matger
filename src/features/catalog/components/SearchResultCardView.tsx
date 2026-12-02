import React from "react";
import { Link } from "react-router-dom";
import { Star, Heart } from "lucide-react";

interface SearchResultCardViewProps {
  items: any[];
  onNavigate: (path: string) => void;
}

export const SearchResultCardView: React.FC<SearchResultCardViewProps> = ({
  items,
  onNavigate,
}) => {
  return (
    <div
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 md:gap-4 px-3 md:px-0 pb-6"
      dir="rtl"
    >
      {items.map((item) => (
        <Link
          key={item.id}
          to={`/product/${item.id}`}
          className="bg-card rounded-xl border border-border shadow-sm p-2.5 md:p-3.5 cursor-pointer hover:border-primary/50 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="relative">
              <div className="w-full aspect-[4/3] md:aspect-square bg-secondary rounded-lg flex items-center justify-center mb-2 overflow-hidden">
                <img loading="lazy" decoding="async"
                  src={item.image}
                  alt={item.name}
                  className="w-3/4 h-3/4 md:w-3/4 md:h-3/4 object-contain transition-transform group-hover:scale-105"
                />
              </div>
              {item.discount && (
                <span className="absolute top-1.5 right-1.5 bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded">
                  -{item.discount}%
                </span>
              )}
              <button
                onClick={(e) => e.preventDefault()}
                className="absolute top-1.5 left-1.5 w-7 h-7 bg-card/90 rounded-full flex items-center justify-center border border-border hover:text-destructive"
              >
                <Heart className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
              {!item.inStock && (
                <div className="absolute inset-0 bg-card/60 rounded-lg flex items-center justify-center">
                  <span className="text-xs font-bold text-destructive bg-card px-2 py-1 rounded shadow">
                    غير متوفر
                  </span>
                </div>
              )}
            </div>
            <span className="text-[10px] text-muted-foreground block mb-0.5">
              OEM: {item.oem || "معتمد"}
            </span>
            <h3 className="text-xs md:text-sm font-bold leading-snug mb-1 line-clamp-2 text-foreground">
              {item.name}
            </h3>
            <div className="flex items-center gap-1 mb-2">
              <Star className="w-3 h-3 fill-warning text-warning" />
              <span className="text-xs font-semibold">{item.rating}</span>
              <span className="text-[10px] text-muted-foreground">({item.reviews})</span>
            </div>
          </div>

          <div className="pt-2 border-t border-border/70 flex items-center justify-between">
            <div>
              <span className="text-sm md:text-base font-black text-foreground">
                SAR {item.price}
              </span>
              {item.oldPrice && (
                <span className="text-[10px] text-muted-foreground line-through mr-1 block">
                  SAR {item.oldPrice}
                </span>
              )}
            </div>
            <span className="text-[11px] font-bold text-primary hover:underline">التفاصيل</span>
          </div>
        </Link>
      ))}
    </div>
  );
};
