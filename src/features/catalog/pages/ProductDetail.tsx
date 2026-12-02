import React from "react";
import { ArrowRight, Heart, ShoppingCart, Loader2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import ShareButton from "@/components/shared/ShareButton";
import ProductSuggestions from "@/components/product/ProductSuggestions";
import NotFound from "@/pages/NotFound";

import ProductImageShowcase from "../components/product/ProductImageShowcase";
import ProductInfoPanel from "../components/product/ProductInfoPanel";
import ProductDetailTabs from "../components/product/ProductDetailTabs";
import { useProductDetail } from "../hooks/useProductDetail";

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    isLoading,
    product,
    isFavorite,
    qty,
    setQty,
    activeTab,
    setActiveTab,
    userRating,
    setUserRating,
    reviewText,
    setReviewText,
    totalItems,
    isInCompare,
    dbReviews,
    reviewsLoading,
    handleAddToCart,
    handleCompare,
    handleToggleFavorite,
    handleSubmitReview,
  } = useProductDetail(id);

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
