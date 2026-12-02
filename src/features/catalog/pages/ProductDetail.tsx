import React, { useState, useEffect } from "react";
import { ArrowRight, Heart, ShoppingCart, Loader2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useCart } from "@/contexts/CartContext";
import { useCompare } from "@/contexts/CompareContext";
import { useAuth } from "@/contexts/AuthContext";
import { useProducts, useWishlist, useProductReviews } from "@/hooks/useSupabaseQuery";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import ShareButton from "@/components/shared/ShareButton";
import ProductSuggestions from "@/components/product/ProductSuggestions";
import { mapDbProduct } from "@/lib/productMapper";
import NotFound from "@/pages/NotFound";

import ProductImageShowcase from "../components/product/ProductImageShowcase";
import ProductInfoPanel from "../components/product/ProductInfoPanel";
import ProductDetailTabs from "../components/product/ProductDetailTabs";

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { data: dbProducts, isLoading } = useProducts();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "compatibility" | "reviews">("details");
  const [userRating, setUserRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { addItem, totalItems } = useCart();
  const { addItem: addToCompare, isInCompare } = useCompare();
  const { user } = useAuth();
  const { data: wishlist } = useWishlist(user?.id);
  const { data: dbReviews, isLoading: reviewsLoading } = useProductReviews(id);

  // Reset qty when product changes
  useEffect(() => {
    setQty(1);
  }, [id]);

  const products = (dbProducts || []).map(mapDbProduct);
  const product = products.find((p) => p.id === id);
  const isFavorite = !!wishlist?.some((w) => w.product_id === product?.id);

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (!product) {
    return <NotFound />;
  }

  const handleAddToCart = () => {
    addItem(product, qty);
    toast.success(`تمت إضافة ${product.name} إلى السلة`);
  };

  const handleCompare = () => {
    if (addToCompare(product)) {
      toast.success("تمت الإضافة للمقارنة");
    } else {
      toast.error("يمكنك مقارنة 3 منتجات كحد أقصى");
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      navigate("/auth");
      return;
    }
    if (isFavorite) {
      const { error } = await supabase
        .from("wishlist")
        .delete()
        .eq("user_id", user.id)
        .eq("product_id", product.id);
      if (error) {
        toast.error("حدث خطأ");
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["wishlist", user.id] });
      toast.success("تمت الإزالة من المفضلة");
    } else {
      const { error } = await supabase
        .from("wishlist")
        .insert({ user_id: user.id, product_id: product.id });
      if (error) {
        if (error.code === "23505") {
          toast.info("المنتج موجود في المفضلة بالفعل");
          return;
        }
        toast.error("حدث خطأ");
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["wishlist", user.id] });
      toast.success("تمت الإضافة للمفضلة");
    }
  };

  const handleSubmitReview = async () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول");
      navigate("/auth");
      return;
    }
    if (userRating === 0) return;
    const { error } = await supabase.from("product_reviews").insert({
      product_id: product.id,
      user_id: user.id,
      rating: userRating,
      comment: reviewText.trim(),
    });
    if (error) {
      toast.error("حدث خطأ في إرسال التقييم");
      return;
    }
    setUserRating(0);
    setReviewText("");
    queryClient.invalidateQueries({ queryKey: ["product_reviews", product.id] });
    queryClient.invalidateQueries({ queryKey: ["products"] });
    toast.success("تم إرسال التقييم بنجاح!");
  };

  return (
    <AppLayout>
      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-4 h-[var(--nav-height)] bg-card border-b border-border sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-sm text-muted-foreground truncate max-w-[200px]" dir="rtl">
          {product.category} &gt; {product.name}
        </p>
        <div className="flex items-center gap-2">
          <ShareButton
            title={product.name}
            text={`${product.name} - ${product.price} ر.س | OEM: ${product.oem}`}
          />
          <button onClick={handleToggleFavorite} aria-label="إضافة إلى المفضلة" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? "fill-destructive text-destructive" : "text-muted-foreground"
              }`}
            />
          </button>
          <button onClick={() => navigate("/cart")} aria-label="سلة المشتريات" className="relative p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
            <ShoppingCart className="w-5 h-5 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-destructive text-primary-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Desktop Breadcrumbs */}
      <div
        className="hidden md:flex items-center gap-2 text-xs text-muted-foreground mb-6"
        dir="rtl"
      >
        <button onClick={() => navigate("/")} className="hover:text-foreground transition-colors">
          الرئيسية
        </button>
        <span>&gt;</span>
        <button
          onClick={() => navigate(`/search?category=${encodeURIComponent(product.category)}`)}
          className="hover:text-foreground transition-colors"
        >
          {product.category}
        </button>
        <span>&gt;</span>
        <span className="text-foreground font-semibold truncate max-w-md">{product.name}</span>
      </div>

      {/* Main 2-Column Product Section */}
      <div className="md:grid md:grid-cols-12 md:gap-10 items-start mb-10" dir="rtl">
        <div className="md:col-span-5">
          <ProductImageShowcase
            product={product}
            isFavorite={isFavorite}
            onToggleFavorite={handleToggleFavorite}
          />
        </div>

        <ProductInfoPanel
          product={product}
          qty={qty}
          setQty={setQty}
          isInCompare={isInCompare(product.id)}
          onCompare={handleCompare}
          onAddToCart={handleAddToCart}
        />
      </div>

      {/* Tabs & Full Specifications Section */}
      <ProductDetailTabs
        compat={product.compat || []}
        reviewsCount={product.reviews}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRating={userRating}
        setUserRating={setUserRating}
        reviewText={reviewText}
        setReviewText={setReviewText}
        onSubmitReview={handleSubmitReview}
        dbReviews={dbReviews}
        reviewsLoading={reviewsLoading}
      />

      {/* Product Suggestions */}
      <ProductSuggestions currentProductId={product.id} />

      {/* Mobile Sticky Action Bar */}
      <div
        className="md:hidden sticky bottom-[var(--bottom-nav-height)] bg-card border-t border-border px-3 py-2.5 flex gap-2.5"
        dir="rtl"
      >
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="flex-1 bg-primary text-primary-foreground font-bold text-sm py-2.5 rounded-xl transition-transform active:scale-[0.97] shadow-md disabled:opacity-50 promo-cta"
        >
          أضف للسلة — SAR {(product.price * qty).toFixed(2)}
        </button>
        <button
          onClick={() => navigate("/quote-request")}
          className="flex-1 border-2 border-primary text-primary font-bold text-sm py-2.5 rounded-xl transition-transform active:scale-[0.97]"
        >
          طلب عرض سعر
        </button>
      </div>
    </AppLayout>
  );
};

export default ProductDetail;
