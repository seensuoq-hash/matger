import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Order, OrderStatus, statuses } from "./OrderTypes";

interface OrderStatusActionsProps {
  order: Order;
  newStatus: OrderStatus | "";
  setNewStatus: (s: OrderStatus | "") => void;
  orderNote: string;
  setOrderNote: (n: string) => void;
  onStatusChange: (orderId: string, status: OrderStatus) => void;
  onPaymentAction: (orderId: string, action: "مؤكد" | "مرفوض") => void;
}

export const OrderStatusActions = ({
  order,
  newStatus,
  setNewStatus,
  orderNote,
  setOrderNote,
  onStatusChange,
  onPaymentAction,
}: OrderStatusActionsProps) => {
  if (order.status === "مكتمل" || order.status === "ملغي") {
    return null;
  }

  return (
    <div className="space-y-2.5 pt-1 border-t border-border">
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold text-foreground">تغيير الحالة</p>
        <Select value={newStatus} onValueChange={(v) => setNewStatus(v as OrderStatus)}>
          <SelectTrigger className="h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <p className="text-[11px] font-semibold text-foreground">إضافة ملاحظة</p>
        <Textarea
          placeholder="أضف ملاحظة..."
          className="text-xs min-h-[60px]"
          rows={2}
          value={orderNote}
          onChange={(e) => setOrderNote(e.target.value)}
        />
      </div>

      {order.paymentStatus === "بانتظار التأكيد" && (
        <div className="flex gap-2">
          <Button
            size="sm"
            className="flex-1 h-8 text-xs"
            onClick={() => onPaymentAction(order.id, "مؤكد")}
          >
            تأكيد الدفع
          </Button>
          <Button
            size="sm"
            variant="destructive"
            className="flex-1 h-8 text-xs"
            onClick={() => onPaymentAction(order.id, "مرفوض")}
          >
            رفض
          </Button>
        </div>
      )}

      <Button
        className="w-full h-8 text-xs"
        onClick={() => {
          if (newStatus && newStatus !== order.status) {
            onStatusChange(order.id, newStatus as OrderStatus);
          }
        }}
      >
        حفظ التغييرات
      </Button>
    </div>
  );
};
