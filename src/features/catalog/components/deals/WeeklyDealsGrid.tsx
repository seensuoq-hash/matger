import { Star } from "lucide-react";
import type { Product } from "@/data/products";

interface WeeklyDealsGridProps {
  deals: Product[];
  onNavigate: (path: string) => void;
  onAddToCart: (item: Product) => void;
}

export const WeeklyDealsGrid = ({
  deals,
  onNavigate,
  onAddToCart,
}: WeeklyDealsGridProps) => {
  if (deals.length === 0) return null;

  return (
    <section className="animate-fade-in-up stagger-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base md:text-xl font-bold text-foreground flex items-center gap-2">
          عروض الأسبوع المختارة
        </h2>
        <span className="text-xs text-muted-foreground">
          {deals.length} قطع متوفرة بعروض خاصة
        </span>
      </div>
      <div className={`grid md:grid-cols-3 lg:grid-cols-4 gap-4 ${deals.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
        {deals.map((item) => (
          <div
            key={item.id}
            onClick={() => onNavigate(`/product/${item.id}`)}
            className="bg-card border border-border rounded-xl shadow-sm p-2.5 md:p-3.5 cursor-pointer hover:border-primary/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-full aspect-[4/3] md:aspect-square bg-secondary rounded-lg flex items-center justify-center mb-2.5 relative overflow-hidden">
                <img src={item.image} alt={item.name} className="w-3/4 h-3/4 object-contain" />
                {item.discount && (
                  <span className="absolute top-1.5 right-1.5 bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded">
                    -{item.discount}%
                  </span>
                )}
              </div>
              <h3 className="text-xs md:text-sm font-bold leading-snug mb-1 line-clamp-2 text-foreground">
                {item.name}
              </h3>
              <div className="flex items-center gap-1 mb-2">
                <Star className="w-3 h-3 fill-warning text-warning" />
                <span className="text-xs font-medium">{item.rating}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-border/60 flex items-center justify-between">
              <div>
                <span className="text-sm md:text-base font-black text-foreground">
                  SAR {item.price}
                </span>
                {item.oldPrice && (
                  <span className="text-[11px] text-muted-foreground line-through mr-1 block">
                    SAR {item.oldPrice}
                  </span>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(item);
                }}
                className="bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1.5 rounded-lg hover:bg-primary/90 transition-all"
              >
                أضف
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WeeklyDealsGrid;
