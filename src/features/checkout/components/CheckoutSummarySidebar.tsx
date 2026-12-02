import React from "react";
import { Check, Truck } from "lucide-react";

interface CheckoutSummarySidebarProps {
  totalItems: number;
  subtotal: number;
  discount: number;
  discountAmount: number;
  coupon: string | null;
  cityName?: string;
  deliveryFee: number;
  vat: number;
  total: number;
  format: (amount: number) => string;
  step: number;
  submitting: boolean;
  onNext: () => void;
}

export const CheckoutSummarySidebar: React.FC<CheckoutSummarySidebarProps> = ({
  totalItems,
  subtotal,
  discount,
  discountAmount,
  coupon,
  cityName,
  deliveryFee,
  vat,
  total,
  format,
  step,
  submitting,
  onNext,
}) => {
  return (
    <div className="space-y-4">
      <div className="bg-card rounded-2xl border border-border p-3.5 md:p-5 shadow-sm space-y-4">
        <h2 className="text-base font-bold pb-2 border-b border-border">ملخص التكلفة</h2>
        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">المجموع الفرعي ({totalItems} منتج)</span>
            <span className="font-semibold">{format(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between">
              <span className="text-success font-medium">
                الخصم ({coupon} - {discount}%)
              </span>
              <span className="font-bold text-success">- {format(discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">رسوم الشحن ({cityName || "المدينة"})</span>
            <span className="font-semibold">
              {deliveryFee === 0 ? "مجاني 🎉" : format(deliveryFee)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">ضريبة القيمة المضافة (15%)</span>
            <span className="font-semibold">{format(vat)}</span>
          </div>
          <div className="border-t border-border pt-3 flex justify-between items-baseline">
            <span className="text-base font-bold">المجموع النهائي</span>
            <span className="text-xl font-black text-primary">{format(total)}</span>
          </div>
        </div>

        <button
          onClick={onNext}
          disabled={submitting}
          className="w-full py-2.5 md:py-3.5 bg-primary text-primary-foreground font-bold text-sm rounded-xl shadow-md hover:bg-primary/90 transition-colors disabled:opacity-50 promo-cta"
        >
          {submitting
            ? "جاري الإرسال..."
            : step === 2
            ? `تأكيد الطلب — ${format(total)}`
            : "المتابعة"}
        </button>
      </div>

      <div className="bg-muted/40 rounded-2xl border border-border p-3 md:p-4 text-xs space-y-2 text-muted-foreground">
        <div className="flex items-center gap-2 text-foreground font-bold">
          <Check className="w-4 h-4 text-success" /> ضمان قطع غيار أصلية 100%
        </div>
        <div className="flex items-center gap-2 text-foreground font-bold">
          <Truck className="w-4 h-4 text-primary" /> شحن وتوصيل لكافة المحافظات اليمنية
        </div>
      </div>
    </div>
  );
};

export default CheckoutSummarySidebar;
