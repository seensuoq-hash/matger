import { ChevronLeft } from "lucide-react";
import type { Product } from "@/data/products";

interface HomeDealsSectionProps {
  deals: Product[];
  onNavigate: (path: string) => void;
}

export const HomeDealsSection = ({ deals, onNavigate }: HomeDealsSectionProps) => {
  if (deals.length === 0) return null;

  return (
    <section className="px-4 md:px-0 mb-6 md:mb-10 animate-fade-in-up stagger-5" dir="rtl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base md:text-xl font-bold text-foreground">أفضل العروض الحالية</h2>
          <p className="hidden md:block text-xs text-muted-foreground mt-0.5">
            وفر أكثر مع باقات التخفيضات الأسبوعية
          </p>
        </div>
        <button
          className="text-xs md:text-sm text-primary font-medium flex items-center gap-1 hover:underline min-h-[40px]"
          onClick={() => onNavigate("/deals")}
        >
          تصفح جميع العروض <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {deals.map((item) => (
          <div
            key={item.id}
            onClick={() => onNavigate(`/product/${item.id}`)}
            className="bg-card rounded-xl border border-border shadow-sm p-4 cursor-pointer hover:border-primary/50 transition-all flex items-center gap-4"
          >
            <div className="w-24 h-24 bg-secondary rounded-lg flex items-center justify-center shrink-0">
              <img loading="lazy" decoding="async" src={item.image} alt={item.name} className="h-20 object-contain" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs md:text-sm font-bold line-clamp-2 mb-1">{item.name}</h4>
              <p className="text-base font-black text-primary mb-0.5">{item.price} ر.س</p>
              {item.oldPrice && (
                <p className="text-xs text-muted-foreground line-through">{item.oldPrice} ر.س</p>
              )}
            </div>
          </div>
        ))}
        <div
          onClick={() => onNavigate("/deals")}
          className="bg-muted/40 border border-dashed border-border hover:border-primary rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
        >
          <p className="text-xs md:text-sm font-bold mb-1 text-foreground">عروض إضافية حصرية</p>
          <p className="text-3xl font-black text-primary">25%</p>
          <p className="text-xs font-semibold text-muted-foreground mt-0.5">خصومات على قطع مختارة</p>
        </div>
      </div>
    </section>
  );
};

export default HomeDealsSection;
