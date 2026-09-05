import React from "react";
import { Badge } from "@/components/ui/badge";
import ClientDataGrid from "@/components/ui/ClientDataGrid";
import { trackingStatusColors } from "./OrderTimelineCard";

interface OrderItem {
  id?: string;
  product_name: string;
  sku?: string;
  qty: number;
  price: number | string;
}

interface OrderDetailsCardProps {
  order: {
    id: string;
    order_number?: string;
    created_at: string;
    status: string;
    total: number | string;
    payment_method?: string;
    city: string;
    address: string;
    notes?: string;
  };
  items: OrderItem[];
}

export const OrderDetailsCard: React.FC<OrderDetailsCardProps> = ({ order, items }) => {
  return (
    <div className="bg-card rounded-2xl border border-border p-5 shadow-sm space-y-3">
      <h3 className="text-sm font-bold border-b border-border pb-3 text-foreground">
        تفاصيل الشحنة والطلب
      </h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">رقم الطلب</span>
          <span className="font-mono font-bold text-foreground">{order.order_number}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">تاريخ الطلب</span>
          <span className="font-medium text-foreground">
            {new Date(order.created_at).toLocaleDateString("ar-YE")}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">الحالة</span>
          <Badge
            variant="outline"
            className={trackingStatusColors[order.status] || "bg-muted text-foreground"}
          >
            {order.status}
          </Badge>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">المبلغ الإجمالي</span>
          <span className="font-bold text-primary">SAR {Number(order.total).toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">طريقة الدفع</span>
          <span className="font-semibold text-foreground">{order.payment_method || "—"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">عنوان التسليم</span>
          <span className="font-semibold text-left">
            {order.city}، {order.address}
          </span>
        </div>
        {order.notes && (
          <div className="pt-2 border-t border-border">
            <span className="text-muted-foreground text-xs">ملاحظات: </span>
            <span className="text-xs">{order.notes}</span>
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="pt-5 border-t border-border space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs sm:text-sm font-bold text-foreground">
              محتويات الشحنة المفصلة ({items.length} قطع)
            </h4>
            <span className="text-[11px] text-muted-foreground">جدول مواصفات وأسعار القطع</span>
          </div>

          <ClientDataGrid
            compact={true}
            columns={[
              {
                key: "index",
                header: "#",
                width: "w-12",
                align: "center",
                cell: (_, idx) => (
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {idx + 1}
                  </span>
                ),
              },
              {
                key: "product_name",
                header: "اسم القطعة المطلوبة",
                cell: (item) => (
                  <div>
                    <p className="font-bold text-foreground text-xs leading-tight">
                      {item.product_name}
                    </p>
                    {item.sku && (
                      <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                        OEM/SKU: {item.sku}
                      </p>
                    )}
                  </div>
                ),
              },
              {
                key: "qty",
                header: "الكمية",
                width: "w-20",
                align: "center",
                cell: (item) => (
                  <span className="font-mono font-bold px-2 py-0.5 rounded bg-muted/60 text-foreground text-xs">
                    {item.qty}
                  </span>
                ),
              },
              {
                key: "price",
                header: "سعر الوحدة",
                width: "w-28",
                align: "right",
                cell: (item) => (
                  <span className="font-mono text-muted-foreground text-xs">
                    SAR {Number(item.price).toFixed(2)}
                  </span>
                ),
              },
              {
                key: "subtotal",
                header: "الإجمالي",
                width: "w-32",
                align: "right",
                cell: (item) => (
                  <span className="font-bold font-mono text-primary text-xs">
                    SAR {(Number(item.price) * Number(item.qty || 1)).toFixed(2)}
                  </span>
                ),
              },
            ]}
            data={items}
            rowKey={(it) => it.id || it.product_name}
            enableExport={true}
            exportFileName={`فاتورة_شحنة_${order.order_number || order.id}`}
          />
        </div>
      )}
    </div>
  );
};

export default OrderDetailsCard;
