import React from "react";
import { MapPin, CreditCard } from "lucide-react";
import { yemenExchanges } from "@/data/yemenData";
import { CartItem } from "@/contexts/CartContext";

interface CheckoutReviewStepProps {
  items: CartItem[];
  totalItems: number;
  format: (amount: number) => string;
  selectedAddr?: {
    name: string;
    city: string;
    detail: string;
    phone: string;
  };
  selectedPayment: string;
  selectedExchange: string | null;
  currency: {
    name: string;
    symbol: string;
  };
}

export const CheckoutReviewStep: React.FC<CheckoutReviewStepProps> = ({
  items,
  totalItems,
  format,
  selectedAddr,
  selectedPayment,
  selectedExchange,
  currency,
}) => {
  return (
    <section className="animate-fade-in-up space-y-3.5 md:space-y-5">
      <div className="bg-card rounded-2xl border border-border p-3.5 md:p-5 shadow-sm space-y-4">
        <h3 className="text-base font-bold">المنتجات المطلوبة ({totalItems})</h3>
        <div className="divide-y divide-border">
          {items.map((item) => (
            <div key={item.product.id} className="flex items-center gap-4 py-3">
              <div className="w-14 h-14 bg-muted/50 rounded-xl flex items-center justify-center shrink-0 border border-border">
                <img src={item.product.image} alt="" className="w-10 h-10 object-contain" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate text-foreground">{item.product.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  الكمية: {item.qty} × {format(item.product.price)}
                </p>
              </div>
              <span className="text-sm font-black text-foreground">
                {format(item.product.price * item.qty)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card rounded-2xl border border-border p-3 md:p-4 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-xs">
            <MapPin className="w-4 h-4" /> عنوان الشحن
          </div>
          <p className="text-sm font-semibold text-foreground">
            {selectedAddr?.city}، {selectedAddr?.detail}
          </p>
          <p className="text-xs text-muted-foreground">
            المستلم: {selectedAddr?.name} ({selectedAddr?.phone})
          </p>
        </div>
        <div className="bg-card rounded-2xl border border-border p-3 md:p-4 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-xs">
            <CreditCard className="w-4 h-4" /> طريقة السداد المختارة
          </div>
          <p className="text-sm font-semibold text-foreground">
            {selectedPayment === "cod"
              ? "الدفع نقداً عند الاستلام"
              : `تحويل عبر ${yemenExchanges.find((e) => e.id === selectedExchange)?.name || "صرافة"}`}
          </p>
          <p className="text-xs text-muted-foreground">
            عملة الحساب: {currency.name} ({currency.symbol})
          </p>
        </div>
      </div>
    </section>
  );
};

export default CheckoutReviewStep;
