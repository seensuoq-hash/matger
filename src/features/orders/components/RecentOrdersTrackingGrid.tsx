import React from "react";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ClientDataGrid from "@/components/ui/ClientDataGrid";
import { trackingStatusColors } from "./OrderTimelineCard";

interface RecentOrdersTrackingGridProps {
  orders: any[];
  onSelectOrder: (trackingCode: string) => void;
  onViewAllOrders: () => void;
}

export const RecentOrdersTrackingGrid: React.FC<RecentOrdersTrackingGridProps> = ({
  orders,
  onSelectOrder,
  onViewAllOrders,
}) => {
  if (!orders || orders.length === 0) return null;

  return (
    <div className="mt-8 pt-8 border-t border-border">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-foreground flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-primary" />
          طلباتك الأخيرة
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewAllOrders}
          className="text-xs text-primary font-bold"
        >
          عرض جميع الطلبات
          <ArrowRight className="w-3.5 h-3.5 mr-1" />
        </Button>
      </div>

      <ClientDataGrid
        compact={true}
        title="سجل التتبع السريع لطلباتك"
        columns={[
          {
            key: "order_number",
            header: "رقم الطلب",
            width: "w-36",
            cell: (ord) => (
              <span className="font-mono font-bold text-primary hover:underline cursor-pointer">
                #{ord.order_number || ord.id.slice(0, 8)}
              </span>
            ),
          },
          {
            key: "created_at",
            header: "تاريخ الطلب",
            width: "w-32",
            cell: (ord) => (
              <span className="font-mono text-[11px] text-muted-foreground">
                {new Date(ord.created_at).toLocaleDateString("ar-YE")}
              </span>
            ),
          },
          {
            key: "total",
            header: "المبلغ الإجمالي",
            width: "w-32",
            align: "right",
            cell: (ord) => (
              <span className="font-mono font-bold text-primary">
                SAR {Number(ord.total).toFixed(2)}
              </span>
            ),
          },
          {
            key: "status",
            header: "الحالة الحالية",
            width: "w-32",
            align: "center",
            cell: (ord) => (
              <Badge
                variant="outline"
                className={`text-[10px] font-bold ${trackingStatusColors[ord.status] || ""}`}
              >
                {ord.status}
              </Badge>
            ),
          },
          {
            key: "action",
            header: "التتبع المباشر",
            width: "w-28",
            align: "center",
            cell: (ord) => (
              <Button
                size="sm"
                variant="ghost"
                className="h-7 text-xs font-bold text-primary hover:bg-primary/10"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectOrder(ord.order_number || ord.id);
                }}
              >
                تتبع الآن
              </Button>
            ),
          },
        ]}
        data={orders.slice(0, 6)}
        rowKey={(ord) => ord.id}
        onRowClick={(ord) => onSelectOrder(ord.order_number || ord.id)}
        enableExport={false}
      />
    </div>
  );
};

export default RecentOrdersTrackingGrid;
