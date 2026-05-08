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
      <header className="bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
        <h1 className="text-base font-bold">الأقسام</h1>
        <div className="w-5" />
      </header>
      <div className="px-4 py-3">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-10 rounded-lg bg-card border border-border pr-9 pl-3 text-sm outline-none" placeholder="ابحث في الأقسام..." dir="rtl" />
        </div>
      </div>
      {isLoading ? (
        <div className="flex items-center justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : filtered.length === 0 ? (
        <AdminEmptyState title="لا توجد أقسام بعد" description="سيتم عرض الأقسام هنا فور إضافتها من لوحة التحكم" />
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4 pb-6" dir="rtl">
          {filtered.map((cat: any, i: number) => (
            <button key={cat.id} onClick={() => navigate(`/search?category=${encodeURIComponent(cat.name)}`)} className={`bg-card rounded-xl p-4 flex flex-col items-center gap-2 shadow-sm active:scale-[0.97] transition-transform animate-fade-in-up stagger-${Math.min(i + 1, 5)}`}>
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-3xl">{cat.icon || <Package className="w-8 h-8 text-muted-foreground" />}</div>
              <span className="text-sm font-semibold">{cat.name}</span>
              <ChevronLeft className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default Categories;
