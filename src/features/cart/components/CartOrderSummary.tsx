import React, { useState } from "react";
import { Tag, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface CartOrderSummaryProps {
  totalItems: number;
  subtotal: number;
  discount: number;
  discountAmount: number;
  coupon: string | null;
  shipping: number | null;
  vat: number;
  total: number;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
}

export const CartOrderSummary: React.FC<CartOrderSummaryProps> = ({
  totalItems,
  subtotal,
  discount,
  discountAmount,
  coupon,
  shipping,
  vat,
  total,
  applyCoupon,
  removeCoupon,
}) => {
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState(false);

  const handleApplyCoupon = async () => {
    const ok = await applyCoupon(couponInput);
    if (ok) {
      setCouponError(false);
      setCouponInput("");
    } else {
      setCouponError(true);
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4 md:sticky md:top-24">
      <h2 className="text-base font-bold text-foreground pb-2 border-b border-border">ملخص الطلب</h2>

      {/* Coupon Section */}
      <div>
        {coupon ? (
          <div className="bg-success/10 border border-success/20 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-success" />
              <span className="text-xs font-bold text-success">
                كوبون {coupon} — خصم {discount > 0 ? `${discount}%` : `SAR ${discountAmount.toFixed(2)}`}
              </span>
            </div>
            <button onClick={removeCoupon} className="text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div>
            <div className="flex gap-2">
              <input
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value);
                  setCouponError(false);
                }}
                className={`flex-1 h-9 rounded-lg bg-muted/40 border px-3 text-xs outline-none focus:border-primary ${
                  couponError ? "border-destructive" : "border-border"
                }`}
                placeholder="أدخل كود الخصم..."
              />
              <button
                onClick={handleApplyCoupon}
                className="bg-primary text-primary-foreground text-xs font-bold px-4 rounded-lg hover:bg-primary/90 transition-all promo-cta"
              >
                تطبيق
              </button>
            </div>
            {couponError && (
              <p className="text-[11px] text-destructive mt-1">كود الخصم المدخل غير صالح</p>
            )}
          </div>
        )}
      </div>

      {/* Financial Calculation */}
      <div className="space-y-2.5 pt-2 text-xs">
        <div className="flex justify-between">
          <span className="text-muted-foreground">المجموع الفرعي ({totalItems} قطع)</span>
          <span className="font-semibold text-foreground">SAR {subtotal.toFixed(2)}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex justify-between text-success">
            <span>قيمة الخصم{discount > 0 ? ` (${discount}%)` : ""}</span>
            <span className="font-semibold">- SAR {discountAmount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-muted-foreground">تكلفة الشحن والتوصيل</span>
          <span className="font-semibold text-foreground">
            {shipping === null ? "يُحدد عند إتمام الطلب" : shipping === 0 ? "مجاني" : `SAR ${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">ضريبة القيمة المضافة (15%)</span>
          <span className="font-semibold text-foreground">SAR {vat.toFixed(2)}</span>
        </div>
        <div className="border-t border-border pt-3 flex justify-between items-baseline">
          <span className="text-sm font-bold text-foreground">المبلغ الإجمالي</span>
          <span className="text-xl font-black text-primary promo-price">SAR {total.toFixed(2)}</span>
        </div>
      </div>

      {/* Desktop Checkout CTA */}
      <button
        onClick={() => navigate("/checkout")}
        className="w-full bg-primary text-primary-foreground font-bold text-sm py-3.5 rounded-xl hover:bg-primary/90 transition-all shadow-sm active:scale-[0.98] promo-cta"
      >
        المتابعة إلى الدفع — SAR {total.toFixed(2)}
      </button>
    </div>
  );
};

export default CartOrderSummary;
