import React from "react";
import { Check, Package } from "lucide-react";
import { returnReasons } from "@/data/yemenData";

interface OrderContext {
  orderId?: string;
  orderNumber?: string;
  productName?: string;
  deliveredAt?: string;
}

interface ReturnReasonStepProps {
  orderCtx: OrderContext;
  productName: string;
  onProductNameChange: (name: string) => void;
  selectedReason: string | null;
  onSelectReason: (reason: string) => void;
}

export const ReturnReasonStep: React.FC<ReturnReasonStepProps> = ({
  orderCtx,
  productName,
  onProductNameChange,
  selectedReason,
  onSelectReason,
}) => {
  return (
    <section className="space-y-4 animate-fade-in">
      {orderCtx.orderNumber && (
        <div className="bg-muted/40 rounded-xl p-4 flex items-center gap-3 border border-border">
          <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center shrink-0">
            <Package className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold">الطلب رقم #{orderCtx.orderNumber}</p>
            {orderCtx.productName && (
              <p className="text-xs text-muted-foreground">{orderCtx.productName}</p>
            )}
            {orderCtx.deliveredAt && (
              <p className="text-xs text-muted-foreground">
                تاريخ الاستلام: {orderCtx.deliveredAt}
              </p>
            )}
          </div>
        </div>
      )}

      {!orderCtx.productName && (
        <div>
          <label className="block text-sm font-bold mb-2">
            اسم القطعة أو المنتج المراد إرجاعه *
          </label>
          <input
            value={productName}
            onChange={(e) => onProductNameChange(e.target.value)}
            className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
            placeholder="مثال: دينمو بطارية أصلي تويوتا"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-bold mb-2.5">
          ما هو السبب الرئيسي لطلب الإرجاع؟
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {returnReasons.map((reason) => (
            <button
              key={reason}
              onClick={() => onSelectReason(reason)}
              className={`w-full bg-background rounded-xl p-3.5 text-right transition-all flex items-center gap-3 ${
                selectedReason === reason
                  ? "border-2 border-primary ring-2 ring-primary/10 shadow-sm"
                  : "border border-border hover:border-primary/40"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  selectedReason === reason ? "bg-primary border-primary" : "border-border"
                }`}
              >
                {selectedReason === reason && (
                  <Check className="w-3 h-3 text-primary-foreground" />
                )}
              </div>
              <span className="text-sm font-medium">{reason}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
