import { useMemo } from "react";
import { ArrowRight, Flame, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useProducts, useCoupons } from "@/hooks/useSupabaseQuery";
import { mapDbProduct } from "@/lib/productMapper";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import AdminEmptyState from "@/features/admin/components/AdminEmptyState";
import FlashDealsSection from "../components/deals/FlashDealsSection";
import FeaturedCouponBanner from "../components/deals/FeaturedCouponBanner";
import WeeklyDealsGrid from "../components/deals/WeeklyDealsGrid";
import type { Product } from "@/data/products";

const Deals = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { data: dbProducts, isLoading } = useProducts();
  const { data: dbCoupons } = useCoupons();

  const products = useMemo(() => (dbProducts || []).map(mapDbProduct), [dbProducts]);
  const flashDeals = products.filter((p) => p.discount && p.discount >= 20).slice(0, 4);
  const weeklyDeals = products.filter((p) => p.discount).slice(0, 6);
  const featuredCoupon = (dbCoupons || []).find((c: any) => c.active);

  const handleAddToCart = (item: Product) => {
    addItem(item);
    toast.success("تمت الإضافة للسلة");
  };

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <h1 className="text-base font-bold flex items-center gap-1.5">
          <Flame className="w-4 h-4" /> العروض والتخفيضات
        </h1>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-border" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <Flame className="w-6 h-6 text-destructive" />
            العروض والتخفيضات الحصرية
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            أقوى الصفقات والخصومات الأسبوعية على قطع الغيار المعتمدة
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : products.length === 0 ||
        (flashDeals.length === 0 && weeklyDeals.length === 0 && !featuredCoupon) ? (
        <AdminEmptyState title="لا توجد عروض حالياً" description="ترقب أحدث التخفيضات قريباً" />
      ) : (
        <div className="px-4 md:px-0 space-y-8 pb-10" dir="rtl">
          {/* Flash Deals */}
          <FlashDealsSection
            deals={flashDeals}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />

          {/* Featured Coupon */}
          <FeaturedCouponBanner coupon={featuredCoupon} />

          {/* Weekly Deals */}
          <WeeklyDealsGrid
            deals={weeklyDeals}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        </div>
      )}
    </AppLayout>
  );
};

export default Deals;
