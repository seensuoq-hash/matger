import React from "react";
import { OrderRow, orderStatusConfig, orderProgressSteps } from "../types";

interface CustomerOrderCardProps {
  order: OrderRow;
  onTrack: (orderIdOrNumber: string) => void;
}

export const CustomerOrderCard: React.FC<CustomerOrderCardProps> = ({ order, onTrack }) => {
  const config = orderStatusConfig[order.status] || orderStatusConfig["جديد"];
  const StatusIcon = config.icon;

  return (
    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden animate-fade-in-up promo-card">
      <div className="px-5 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-muted/20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-mono font-bold text-xs">
            #
          </div>
          <div>
            <span className="text-sm md:text-base font-black text-foreground font-mono">
              {order.orderNumber}
            </span>
            <p className="text-[11px] text-muted-foreground">تاريخ الطلب: {order.date}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold px-3 py-1 rounded-full border flex items-center gap-1.5 ${config.color}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            {order.status}
          </span>
          <button
            onClick={() => onTrack(order.orderNumber || order.id)}
            className="text-xs font-bold text-primary hover:underline"
          >
            تتبع الشحنة &larr;
          </button>
        </div>
      </div>

      {order.status !== "ملغي" && (
        <div className="px-5 py-4 border-b border-border/60">
          <p className="text-[11px] font-bold text-muted-foreground mb-2">مراحل التوصيل:</p>
          <div className="flex items-center gap-1 max-w-md">
            {orderProgressSteps.map((step, i) => (
              <div key={step} className="flex items-center flex-1 last:flex-initial">
                <div className="flex items-center gap-1.5">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      i <= config.progressStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {i < config.progressStep ? "✓" : i + 1}
                  </div>
                  <span className="text-[11px] font-medium text-foreground">{step}</span>
                </div>
                {i < orderProgressSteps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 rounded-full ${
                      i < config.progressStep ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4 text-muted-foreground">
          <span>
            وجهة الشحن: <strong className="text-foreground">{order.city || "صنعاء"}</strong>
          </span>
          <span>•</span>
          <span>
            طريقة الدفع: <strong className="text-foreground">{order.paymentMethod || "الدفع عند الاستلام"}</strong>
          </span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-muted-foreground">الإجمالي:</span>
          <span className="text-base font-black text-primary promo-price">SAR {order.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default CustomerOrderCard;
