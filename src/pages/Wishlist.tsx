import { useState } from "react";
import { ArrowRight, Heart, Loader2, Table as TableIcon, LayoutGrid } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import WishlistCard from "@/components/wishlist/WishlistCard";
import WishlistGridTable from "@/components/wishlist/WishlistGridTable";
import WishlistEmptyState from "@/components/wishlist/WishlistEmptyState";

const Wishlist = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addItem } = useCart();
  const queryClient = useQueryClient();
  const { data: wishlistData, isLoading } = useWishlist(user?.id);
  const [viewMode, setViewMode] = useState<"cards" | "grid">("cards");

  const items = (wishlistData || [])
    .map((w: any) => ({
      wishlistId: w.id,
      ...w.products,
      image: w.products?.image_url || "/placeholder.svg",
    }))
    .filter((w: any) => w.id);

  const removeItem = async (wishlistId: string) => {
    await supabase.from("wishlist").delete().eq("id", wishlistId);
    queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    toast.success("تمت الإزالة من المفضلة");
  };

  const handleAddToCart = (item: any) => {
    addItem({
      ...item,
      image: item.image,
      oem: item.oem || "",
      category: item.category,
      reviews: item.reviews_count,
      inStock: item.in_stock,
      compat: item.compat || [],
    });
    toast.success("تمت الإضافة للسلة");
  };

  if (!user) {
    return (
      <AppLayout>
        <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
          <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-base font-bold">المفضلة</p>
          <div className="w-5" />
        </header>
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center" dir="rtl">
          <Heart className="w-12 h-12 text-destructive/30 mb-4" />
          <h2 className="text-lg font-bold mb-1">يرجى تسجيل الدخول</h2>
          <p className="text-sm text-muted-foreground mb-4">سجل دخولك لعرض المفضلة</p>
          <button
            onClick={() => navigate("/auth")}
            className="bg-primary text-primary-foreground font-bold text-sm px-6 py-3 rounded-xl"
          >
            تسجيل الدخول
          </button>
        </div>
      </AppLayout>
    );
  }

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">المفضلة</p>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setViewMode(viewMode === "grid" ? "cards" : "grid")}
            className="p-1 bg-primary-foreground/20 rounded-lg text-primary-foreground text-xs font-semibold flex items-center gap-1"
            title="تبديل العرض"
          >
            {viewMode === "grid" ? <LayoutGrid className="w-3.5 h-3.5" /> : <TableIcon className="w-3.5 h-3.5" />}
          </button>
          <span className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full">
            {items.length}
          </span>
        </div>
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-border" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">قائمة المنتجات المفضلة</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            لديك {items.length} قطعة محفوظة في المفضلة
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border">
            <button
              onClick={() => setViewMode("cards")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === "cards"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>بطاقات</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === "grid"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TableIcon className="w-3.5 h-3.5 text-primary" />
              <span>جدول إكسل</span>
            </button>
          </div>

          <button onClick={() => navigate("/")} className="text-xs font-semibold text-primary hover:underline">
            تصفح المزيد من القطع &larr;
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <WishlistEmptyState onBrowse={() => navigate("/")} />
      ) : viewMode === "grid" ? (
        <WishlistGridTable
          items={items}
          onNavigate={navigate}
          onRemove={removeItem}
          onAddToCart={handleAddToCart}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 md:px-0 pb-10" dir="rtl">
          {items.map((item: any) => (
            <WishlistCard
              key={item.wishlistId}
              item={item}
              onNavigate={navigate}
              onRemove={removeItem}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default Wishlist;
