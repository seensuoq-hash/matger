import React, { useState } from "react";
import { ArrowRight, ShoppingBag, Table as TableIcon, LayoutGrid } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useCart } from "@/contexts/CartContext";
import ProductSuggestions from "@/components/product/ProductSuggestions";
import { CartItemList } from "../components/CartItemList";
import { CartOrderSummary } from "../components/CartOrderSummary";

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const {
    items,
    removeItem,
    updateQty,
    totalItems,
    subtotal,
    coupon,
    discount,
    discountAmount,
    applyCoupon,
    removeCoupon,
  } = useCart();
  const [viewMode, setViewMode] = useState<"cards" | "grid">("cards");

  const shipping = subtotal > 500 ? 0 : 25;
  const afterDiscount = subtotal - discountAmount;
  const vat = afterDiscount * 0.15;
  const total = afterDiscount + shipping + vat;

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">سلة المشتريات</p>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setViewMode(viewMode === "grid" ? "cards" : "grid")}
            className="p-1 bg-primary-foreground/20 rounded-lg text-primary-foreground text-xs font-semibold flex items-center gap-1"
            title="تبديل العرض"
          >
            {viewMode === "grid" ? (
              <LayoutGrid className="w-3.5 h-3.5" />
            ) : (
              <TableIcon className="w-3.5 h-3.5" />
            )}
          </button>
          <span className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full">
            {totalItems}
          </span>
        </div>
      </header>

      {/* Desktop Header */}
      <div
        className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-border"
        dir="rtl"
      >
        <div>
          <h1 className="text-2xl font-black text-foreground">سلة المشتريات</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            لديك {totalItems} منتج في سلة الشراء
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* View Switcher */}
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

          <button
            onClick={() => navigate("/")}
            className="text-xs font-semibold text-primary hover:underline"
          >
            متابعة التسوق وإضافة قطع أخرى &larr;
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 px-6 text-center"
          dir="rtl"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
            <ShoppingBag className="w-9 h-9" />
          </div>
          <h2 className="text-xl font-bold mb-1 text-foreground">
            سلة المشتريات فارغة
          </h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            لم تقم بإضافة أي قطع إلى سلة التسوق حتى الآن
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-primary text-primary-foreground font-bold text-sm px-8 py-3 rounded-xl hover:bg-primary/90 transition-all shadow-sm"
          >
            تصفح كتالوج المنتجات
          </button>
        </div>
      ) : (
        <div className="md:grid md:grid-cols-12 md:gap-8 items-start" dir="rtl">
          {/* Main Column: Items List or Excel Grid */}
          <div className="md:col-span-8 space-y-4">
            <CartItemList
              items={items}
              viewMode={viewMode}
              updateQty={updateQty}
              removeItem={removeItem}
            />

            <div className="pt-4 px-4 md:px-0">
              <ProductSuggestions
                title="قطع مقترحة قد تحتاجها"
                maxItems={4}
                currentProductId={items[0]?.product.id}
              />
            </div>
          </div>

          {/* Sticky Summary Column */}
          <div className="md:col-span-4 px-4 md:px-0 pt-4 md:pt-0">
            <CartOrderSummary
              totalItems={totalItems}
              subtotal={subtotal}
              discount={discount}
              discountAmount={discountAmount}
              coupon={coupon}
              shipping={shipping}
              vat={vat}
              total={total}
              applyCoupon={applyCoupon}
              removeCoupon={removeCoupon}
            />
          </div>

          {/* Mobile Bottom Sticky CTA */}
          <div
            className="md:hidden sticky bottom-[var(--bottom-nav-height)] bg-card border-t border-border px-4 py-3"
            dir="rtl"
          >
            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-primary text-primary-foreground font-bold text-sm py-3.5 rounded-xl transition-transform active:scale-[0.97] shadow-md"
            >
              إتمام الطلب — SAR {total.toFixed(2)}
            </button>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default Cart;
