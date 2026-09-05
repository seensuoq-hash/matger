import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Clock, Truck, CheckCircle, XCircle, CreditCard, MapPin, Package, Printer } from "lucide-react";
import { Order, OrderStatus, paymentStatusColor } from "./OrderTypes";
import { printOrderInvoice } from "./orderInvoicePrinter";
import { OrderStatusActions } from "./OrderStatusActions";

const timelineIcons: Record<string, any> = {
  "جديد": Clock,
  "قيد المعالجة": Package,
  "قيد الشحن": Truck,
  "مكتمل": CheckCircle,
  "ملغي": XCircle,
};

interface Props {
  order: Order | null;
  onClose: () => void;
  newStatus: OrderStatus | "";
  setNewStatus: (s: OrderStatus | "") => void;
  orderNote: string;
  setOrderNote: (n: string) => void;
  onStatusChange: (orderId: string, status: OrderStatus) => void;
  onPaymentAction: (orderId: string, action: "مؤكد" | "مرفوض") => void;
}

const OrderDetailDialog = ({
  order,
  onClose,
  newStatus,
  setNewStatus,
  orderNote,
  setOrderNote,
  onStatusChange,
  onPaymentAction,
}: Props) => {
  if (!order) return null;

  return (
    <Dialog open={!!order} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto p-4" dir="rtl">
        <DialogHeader className="pb-2">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base">تفاصيل الطلب {order.id}</DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-xs h-7"
              onClick={() => printOrderInvoice(order)}
            >
              <Printer className="h-3 w-3" /> طباعة
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-3" id="invoice-print-area">
          {/* Customer & address */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-lg bg-muted/50">
              <p className="text-[10px] text-muted-foreground mb-0.5">العميل</p>
              <p className="text-xs font-medium text-foreground">{order.customer}</p>
              <p className="text-[10px] text-muted-foreground">{order.customerType}</p>
              <p className="text-[10px] text-muted-foreground font-mono" dir="ltr">
                {order.phone}
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-muted/50">
              <p className="text-[10px] text-muted-foreground flex items-center gap-1 mb-0.5">
                <MapPin className="h-2.5 w-2.5" /> التوصيل
              </p>
              <p className="text-xs font-medium text-foreground">{order.city}</p>
              <p className="text-[10px] text-muted-foreground">{order.address}</p>
            </div>
          </div>

          {/* Items */}
          <div className="rounded-lg border border-border overflow-hidden">
            <div className="bg-muted/50 px-2.5 py-1.5">
              <p className="text-[11px] font-semibold text-foreground flex items-center gap-1">
                <Package className="h-3 w-3" /> المنتجات ({order.items.length})
              </p>
            </div>
            <div className="divide-y divide-border">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between px-2.5 py-2">
                  <div>
                    <p className="text-xs font-medium text-foreground">{item.name}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">{item.sku}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-foreground">
                      {(item.qty * item.price).toLocaleString()} ر.س
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {item.qty} × {item.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-muted/30 px-2.5 py-2 space-y-0.5">
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>المنتجات</span>
                <span>{(order.total - order.deliveryFee).toLocaleString()} ر.س</span>
              </div>
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>التوصيل</span>
                <span>{order.deliveryFee > 0 ? `${order.deliveryFee} ر.س` : "مجاني"}</span>
              </div>
              <div className="flex justify-between text-xs font-bold text-foreground pt-1 border-t border-border">
                <span>الإجمالي</span>
                <span>{order.total.toLocaleString()} ر.س</span>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="p-2.5 rounded-lg bg-muted/50 space-y-1.5">
            <p className="text-[11px] font-semibold text-foreground">معلومات الدفع</p>
            <div className="flex items-center gap-2">
              <CreditCard className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs text-foreground">{order.paymentMethod}</span>
              {order.exchange && (
                <Badge variant="outline" className="text-[9px] h-4 px-1">
                  {order.exchange}
                </Badge>
              )}
            </div>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${paymentStatusColor[order.paymentStatus]}`}
            >
              {order.paymentStatus}
            </span>
          </div>

          {/* Timeline */}
          <div>
            <p className="text-[11px] font-semibold text-foreground mb-2">تتبع الطلب</p>
            <div className="space-y-0 relative pr-3.5">
              <div className="absolute right-[6px] top-1.5 bottom-1.5 w-0.5 bg-border" />
              {order.timeline.map((step, i) => {
                const Icon = timelineIcons[step.status] || Clock;
                const isLast = i === order.timeline.length - 1;
                return (
                  <div key={i} className="relative flex gap-2.5 pb-3">
                    <div
                      className={`relative z-10 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                        isLast
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-2.5 w-2.5" />
                    </div>
                    <div className="pt-0.5">
                      <p
                        className={`text-[11px] font-medium ${
                          isLast ? "text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {step.status}
                      </p>
                      <p className="text-[10px] text-muted-foreground">{step.date}</p>
                      {step.note && <p className="text-[10px] text-muted-foreground">📝 {step.note}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {order.notes && (
            <div className="p-2.5 rounded-lg border border-primary/30 bg-primary/5">
              <p className="text-[11px] font-semibold text-primary">📝 ملاحظات</p>
              <p className="text-xs text-foreground mt-0.5">{order.notes}</p>
            </div>
          )}

          {/* Actions */}
          <OrderStatusActions
            order={order}
            newStatus={newStatus}
            setNewStatus={setNewStatus}
            orderNote={orderNote}
            setOrderNote={setOrderNote}
            onStatusChange={onStatusChange}
            onPaymentAction={onPaymentAction}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OrderDetailDialog;
