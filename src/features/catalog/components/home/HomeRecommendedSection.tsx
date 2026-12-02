import { ChevronLeft, Star } from "lucide-react";
import type { Product } from "@/data/products";

interface HomeRecommendedSectionProps {
  products: Product[];
  onNavigate: (path: string) => void;
  onAddToCart: (item: Product) => void;
}

export const HomeRecommendedSection = ({
  products,
  onNavigate,
  onAddToCart,
}: HomeRecommendedSectionProps) => {
  if (products.length === 0) return null;

  return (
    <section className="px-4 md:px-0 mb-6 md:mb-10 animate-fade-in-up stagger-4" dir="rtl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base md:text-xl font-bold text-foreground">منتجات مميزة ومختارة</h2>
          <p className="hidden md:block text-xs text-muted-foreground mt-0.5">
            أفضل القطع جودة ومطابقة مع ضمان شامل
          </p>
        </div>
        <button
          className="text-xs md:text-sm text-primary font-medium flex items-center gap-1 hover:underline min-h-[40px]"
          onClick={() => onNavigate("/search")}
        >
          عرض المزيد <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      <div className={`grid gap-3 md:grid-cols-4 md:gap-5 grid-cols-2`}>
        {products.map((item) => (
          <div
            key={item.id}
            onClick={() => onNavigate(`/product/${item.id}`)}
            className="bg-card rounded-xl border border-border/80 shadow-sm p-2 w-full cursor-pointer hover:border-primary/50 transition-all flex flex-col justify-between promo-card"
          >
            <div>
              <div className="w-full h-16 md:h-36 bg-secondary rounded-lg flex items-center justify-center mb-2 relative overflow-hidden">
                <img loading="lazy" decoding="async"
                  src={item.image}
                  alt={item.name}
                  className="h-12 md:h-28 object-contain transition-transform group-hover:scale-105"
                />
                {item.discount && (
                  <span className="absolute top-2 right-2 text-[10px] md:text-xs bg-destructive text-destructive-foreground font-bold px-2 py-0.5 rounded promo-badge">
                    -{item.discount}%
                  </span>
                )}
              </div>
              <span className="text-xs text-muted-foreground block mb-0.5">
                OEM: {item.oem || "معتمد"}
              </span>
              <h3 className="text-xs md:text-sm font-bold mb-1 leading-snug line-clamp-2 text-foreground">
                {item.name}
              </h3>
              {item.rating > 0 && (
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3.5 h-3.5 fill-warning text-warning" />
                  <span className="text-xs font-medium">{item.rating}</span>
                  <span className="text-[10px] text-muted-foreground">({item.reviews || 0})</span>
                </div>
              )}
            </div>

            <div className="pt-1.5 border-t border-border/60">
              {item.oldPrice && (
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[11px] text-muted-foreground line-through whitespace-nowrap">
                    {item.oldPrice} ر.س
                  </span>
                </div>
              )}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
                <span className="text-sm md:text-base font-black text-foreground whitespace-nowrap promo-price">{item.price} ر.س</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(item);
                  }}
                  className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 min-h-[36px] rounded-lg hover:bg-primary/90 transition-all active:scale-95 w-full md:w-auto whitespace-nowrap promo-cta"
                >
                  أضف للسلة
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeRecommendedSection;
