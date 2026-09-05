import React from "react";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Package, Truck, AlertCircle } from "lucide-react";

export const trackingStatusIcon: Record<string, typeof CheckCircle> = {
  "جديد": Clock,
  "قيد التجهيز": Package,
  "قيد الشحن": Truck,
  "تم الشحن": Truck,
  "مكتمل": CheckCircle,
  "ملغي": AlertCircle,
};

export const trackingStatusColors: Record<string, string> = {
  "جديد": "bg-blue-500/10 text-blue-600 border-blue-200 dark:border-blue-900/50",
  "قيد التجهيز": "bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-900/50",
  "قيد الشحن": "bg-indigo-500/10 text-indigo-600 border-indigo-200 dark:border-indigo-900/50",
  "تم الشحن": "bg-purple-500/10 text-purple-600 border-purple-200 dark:border-purple-900/50",
  "مكتمل": "bg-emerald-500/10 text-emerald-600 border-emerald-200 dark:border-emerald-900/50",
  "ملغي": "bg-rose-500/10 text-rose-600 border-rose-200 dark:border-rose-900/50",
};

interface OrderTimelineCardProps {
  orderStatus: string;
  timeline: any[];
  orderCreatedAt?: string;
}

export const OrderTimelineCard: React.FC<OrderTimelineCardProps> = ({
  orderStatus,
  timeline,
  orderCreatedAt,
}) => {
  const steps =
    timeline.length > 0
      ? timeline.map((t) => {
          const Icon = trackingStatusIcon[t.status] ?? CheckCircle;
          return {
            label: t.status,
            time: new Date(t.created_at).toLocaleString("ar-YE"),
            done: true,
            icon: Icon,
          };
        })
      : [
          {
            label: "تم استلام الطلب",
            time: orderCreatedAt ? new Date(orderCreatedAt).toLocaleString("ar-YE") : "",
            done: true,
            icon: CheckCircle,
          },
        ];

  return (
    <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-border mb-6">
        <h3 className="text-base font-bold text-foreground">مراحل الشحن والتوصيل</h3>
        <Badge variant="outline" className={trackingStatusColors[orderStatus] || "bg-muted text-foreground"}>
          {orderStatus}
        </Badge>
      </div>
      <div className="space-y-0">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isLast = i === steps.length - 1;
          return (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-sm ${
                    step.done
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground border border-border"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                {!isLast && <div className={`w-0.5 h-10 my-1 ${step.done ? "bg-primary/50" : "bg-border"}`} />}
              </div>
              <div className="pb-6">
                <p className={`text-sm font-bold ${step.done ? "text-foreground" : "text-muted-foreground"}`}>
                  {step.label}
                </p>
                {step.time && <p className="text-xs text-muted-foreground mt-0.5">{step.time}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTimelineCard;
