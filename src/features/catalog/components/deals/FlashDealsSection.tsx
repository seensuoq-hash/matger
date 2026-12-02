import { useState, useEffect } from "react";
import { Flame, Clock } from "lucide-react";
import type { Product } from "@/data/products";

interface FlashDealsSectionProps {
  deals: Product[];
  onNavigate: (path: string) => void;
  onAddToCart: (item: Product) => void;
}

const CountdownBox = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <span className="bg-primary text-primary-foreground text-sm font-black w-9 h-9 rounded-lg flex items-center justify-center">
      {String(value).padStart(2, "0")}
    </span>
    <span className="text-[9px] text-muted-foreground mt-0.5">{label}</span>
  </div>
);

export const FlashDealsSection = ({
  deals,
  onNavigate,
  onAddToCart,
}: FlashDealsSectionProps) => {
  const [timeLeft, setTimeLeft] = useState(6 * 3600);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  const h = Math.floor(timeLeft / 3600);
  const m = Math.floor((timeLeft % 3600) / 60);
  const s = timeLeft % 60;

  if (deals.length === 0) return null;

  return (
    <section className="animate-fade-in-up stagger-1">
      <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-3 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base md:text-lg font-black text-foreground">عروض فلاش السريعة</h2>
              <p className="text-xs text-muted-foreground">كميات محدودة بأسعار خاصة جداً</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground ml-1">ينتهي العرض خلال:</span>
            <div className="flex items-center gap-1">
              <CountdownBox value={h} label="ساعة" />
              <span className="text-primary font-bold text-base mb-2">:</span>
              <CountdownBox value={m} label="دقيقة" />
              <span className="text-primary font-bold text-base mb-2">:</span>
              <CountdownBox value={s} label="ثانية" />
            </div>
          </div>
        </div>

        {/* Mobile: scroll, Desktop: 4-column grid */}
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible">
          {deals.map((item) => (
            <div
              key={item.id}
              onClick={() => onNavigate(`/product/${item.id}`)}
              className="bg-card border border-border/80 rounded-xl shadow-sm p-3.5 min-w-[170px] md:min-w-0 shrink-0 cursor-pointer hover:border-primary/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-full aspect-square bg-secondary rounded-lg flex items-center justify-center mb-2.5 relative overflow-hidden">
                  <img loading="lazy" decoding="async" src={item.image} alt={item.name} className="w-3/4 h-3/4 object-contain" />
                  <span className="absolute top-1.5 right-1.5 bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded">
                    -{item.discount}%
                  </span>
                </div>
                <h3 className="text-xs md:text-sm font-bold leading-snug mb-1 line-clamp-2 text-foreground">
                  {item.name}
                </h3>
                <p className="text-[10px] text-muted-foreground mb-2">
                  OEM: {item.oem || "معتمد"}
                </p>
              </div>

              <div className="pt-2 border-t border-border/60">
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="text-sm md:text-base font-black text-foreground">
                    SAR {item.price}
                  </span>
                  <span className="text-xs text-muted-foreground line-through">
                    SAR {item.oldPrice}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(item);
                  }}
                  className="w-full bg-primary text-primary-foreground text-xs font-bold py-2 rounded-lg hover:bg-primary/90 transition-all active:scale-95"
                >
                  أضف للسلة
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlashDealsSection;
