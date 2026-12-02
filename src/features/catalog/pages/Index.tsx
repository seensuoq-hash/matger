import { ChevronLeft, Loader2, Car, ShieldCheck, RotateCcw, Headphones } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useCart } from "@/contexts/CartContext";
import { useCompare } from "@/contexts/CompareContext";
import { useProducts, useCategories } from "@/hooks/useSupabaseQuery";
import { mapDbProduct } from "@/lib/productMapper";
import { toast } from "sonner";
import HomeMobileTopBar from "../components/home/HomeMobileTopBar";
import HomeHeroBanner from "../components/home/HomeHeroBanner";
import HomeQuickActions from "../components/home/HomeQuickActions";
import HomeCategoriesSection from "../components/home/HomeCategoriesSection";
import HomeRecommendedSection from "../components/home/HomeRecommendedSection";
import HomeDealsSection from "../components/home/HomeDealsSection";
import type { Product } from "@/data/products";

const Index = () => {
  const navigate = useNavigate();
  const { addItem, totalItems } = useCart();
  const { items: compareItems } = useCompare();
  const { data: dbProducts, isLoading: productsLoading } = useProducts();
  const { data: dbCategories, isLoading: catsLoading } = useCategories();

  const products = (dbProducts || []).map(mapDbProduct);
  const categories = (dbCategories || [])
    .filter((c: any) => c.parent_id === null && c.active)
    .filter((c: any) => {
      // hide empty categories: count products in this category or its children
      const ids = new Set<string>([c.id]);
      (dbCategories || []).forEach((ch: any) => { if (ch.parent_id === c.id) ids.add(ch.id); });
      return products.some((p) => p.category_id && ids.has(p.category_id));
    })
    .slice(0, 6);
  const recommended = products.filter((p) => p.discount).slice(0, 4);
  const deals = products.filter((p) => p.discount && p.discount >= 15).slice(0, 2);

  const isLoading = productsLoading || catsLoading;

  const handleAddToCart = (item: Product) => {
    addItem(item);
    toast.success("تمت الإضافة للسلة");
  };

  return (
    <AppLayout>
      {/* Mobile Top Header */}
      <HomeMobileTopBar
        compareCount={compareItems.length}
        cartCount={totalItems}
        onNavigate={navigate}
      />

      {/* Promo hero (visible only in the Seen promo brand theme) */}
      <div className="promo-hero md:hidden mx-3 mt-3 animate-fade-in-up" dir="rtl">
        <div className="promo-hero-card p-5 flex items-center justify-between gap-3">
          <div className="space-y-2">
            <p className="text-lg font-black leading-snug">جودة أصلية<br />وأداء يدوم</p>
            <button
              onClick={() => navigate("/search")}
              className="promo-cta text-xs font-bold px-4 py-2 rounded-full shadow-md active:scale-95 transition-transform"
            >
              تسوق الآن
            </button>
          </div>
          <img src="/logo-mark.png" alt="سين" className="w-16 h-16 rounded-2xl shadow-lg shrink-0" />
        </div>
      </div>

      {/* Promo trust row (visible only in the Seen promo brand theme) */}
      <div className="promo-hero md:hidden mx-3 mt-2 grid grid-cols-3 gap-2" dir="rtl">
        <div className="promo-trust-item">
          <ShieldCheck className="w-4 h-4" />
          <span>دفع آمن</span>
        </div>
        <div className="promo-trust-item">
          <RotateCcw className="w-4 h-4" />
          <span>إرجاع سهل</span>
        </div>
        <div className="promo-trust-item">
          <Headphones className="w-4 h-4" />
          <span>دعم فني</span>
        </div>
      </div>

      {/* Mobile Vehicle Select Floating Card */}
      <div
        onClick={() => navigate("/vehicle-select")}
        className="md:hidden mx-3 -mt-3 bg-card rounded-xl p-2.5 shadow-md flex items-center justify-between animate-fade-in-up stagger-1 cursor-pointer active:scale-[0.98] transition-transform"
        dir="rtl"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-8 bg-muted rounded flex items-center justify-center text-xs text-muted-foreground"><Car className="w-5 h-5" /></div>
          <div>
            <p className="text-sm font-bold">اختر مركبتك</p>
            <p className="text-xs text-muted-foreground">لعرض القطع المتوافقة</p>
          </div>
        </div>
        <ChevronLeft className="w-4 h-4 text-muted-foreground" />
      </div>

      {/* Desktop Hero Banner */}
      <HomeHeroBanner onNavigate={navigate} />

      {/* Quick Actions */}
      <HomeQuickActions onNavigate={navigate} />

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {/* Categories Section */}
          <HomeCategoriesSection categories={categories} onNavigate={navigate} />

          {/* Recommended Products Section */}
          <HomeRecommendedSection
            products={recommended}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />

          {/* Best Deals Section */}
          <HomeDealsSection deals={deals} onNavigate={navigate} />
        </>
      )}
    </AppLayout>
  );
};

export default Index;
