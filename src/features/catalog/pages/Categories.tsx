import { ArrowRight, Search, ChevronLeft, Loader2, Package } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useCategories } from "@/hooks/useSupabaseQuery";
import { useState } from "react";
import AdminEmptyState from "@/features/admin/components/AdminEmptyState";

const Categories = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const { data: dbCategories, isLoading } = useCategories();
  const categories = (dbCategories || []).filter((c: any) => !c.parent_id && c.active);
  const filtered = search ? categories.filter((c: any) => c.name.includes(search)) : categories;

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground promo-header px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
        <p className="text-base font-bold">الأقسام</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-border" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">جميع أقسام قطع الغيار</h1>
          <p className="text-xs text-muted-foreground mt-0.5">اختر القسم لتصفح كافة القطع والملحقات المتوافقة</p>
        </div>
        <div className="relative w-80">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 rounded-lg bg-card border border-border pr-9 pl-3 text-xs outline-none focus:border-primary"
            placeholder="ابحث في أسماء الأقسام..."
          />
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 py-3">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-10 rounded-lg bg-card border border-border pr-9 pl-3 text-sm outline-none" placeholder="ابحث في الأقسام..." dir="rtl" />
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
      ) : filtered.length === 0 ? (
        <AdminEmptyState title="لا توجد أقسام بعد" description="سيتم عرض الأقسام هنا فور إضافتها من لوحة التحكم" />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 px-4 md:px-0 pb-10" dir="rtl">
          {filtered.map((cat: any, i: number) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/search?category=${encodeURIComponent(cat.name)}`)}
              className={`bg-card border border-border rounded-xl p-5 flex flex-col items-center gap-3 shadow-sm hover:border-primary/50 transition-all group animate-fade-in-up promo-card stagger-${Math.min(i + 1, 5)}`}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-secondary flex items-center justify-center text-3xl md:text-4xl group-hover:scale-105 transition-transform promo-cat-circle">
                {cat.icon || <Package className="w-8 h-8 text-muted-foreground" />}
              </div>
              <div className="text-center">
                <span className="text-xs md:text-sm font-bold text-foreground block">{cat.name}</span>
                <span className="text-[11px] text-muted-foreground flex items-center justify-center gap-0.5 mt-0.5 group-hover:text-primary transition-colors">
                  تصفح القطع <ChevronLeft className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default Categories;
