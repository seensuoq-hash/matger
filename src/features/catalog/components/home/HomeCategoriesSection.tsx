import { ChevronLeft, Package } from "lucide-react";

interface CategoryItem {
  id: string;
  name: string;
  icon?: string | null;
}

interface HomeCategoriesSectionProps {
  categories: CategoryItem[];
  onNavigate: (path: string) => void;
}

export const HomeCategoriesSection = ({
  categories,
  onNavigate,
}: HomeCategoriesSectionProps) => {
  if (!categories || categories.length === 0) return null;

  return (
    <section className="px-4 md:px-0 mb-6 md:mb-10 animate-fade-in-up stagger-3" dir="rtl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base md:text-xl font-bold text-foreground">الأقسام الرئيسية</h2>
          <p className="hidden md:block text-xs text-muted-foreground mt-0.5">
            تصفح القطع وفق الفئات الأكثر طلباً
          </p>
        </div>
        <button
          className="text-xs md:text-sm text-primary font-medium flex items-center gap-1 hover:underline min-h-[40px]"
          onClick={() => onNavigate("/categories")}
        >
          عرض الكل <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1 md:grid md:grid-cols-6 md:gap-4 md:overflow-visible">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onNavigate(`/search?category=${cat.id}`)}
            className="flex flex-col items-center gap-2 shrink-0 group md:bg-card md:border md:border-border md:p-4 md:rounded-xl md:hover:border-primary/50 md:transition-all"
          >
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full md:rounded-xl bg-card md:bg-secondary flex items-center justify-center overflow-hidden transition-all shadow-sm group-hover:shadow-md group-active:scale-95 promo-cat-circle">
              {cat.icon ? (
                <span className="text-2xl md:text-3xl">{cat.icon}</span>
              ) : (
                <Package className="w-6 h-6 md:w-7 md:h-7 text-primary" />
              )}
            </div>
            <span className="text-xs font-semibold text-foreground whitespace-nowrap">
              {cat.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default HomeCategoriesSection;
