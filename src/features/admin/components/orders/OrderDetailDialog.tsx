import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Truck, CheckCircle, XCircle, CreditCard, MapPin, Package, Printer, ShoppingCart } from "lucide-react";
import { Order, OrderStatus, statuses, paymentStatusColor } from "./OrderTypes";

const timelineIcons: Record<string, any> = { "جديد": Clock, "قيد المعالجة": Package, "قيد الشحن": Truck, "مكتمل": CheckCircle, "ملغي": XCircle };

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

const OrderDetailDialog = ({ order, onClose, newStatus, setNewStatus, orderNote, setOrderNote, onStatusChange, onPaymentAction }: Props) => {
  const handlePrint = () => {
    if (!order) return;
    const printContent = document.getElementById("invoice-print-area");
    if (!printContent) { window.print(); return; }
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<html dir="rtl"><head><title>فاتورة ${order.id}</title><style>
      body{font-family:system-ui,sans-serif;padding:32px;font-size:13px;color:#1a1a1a;max-width:700px;margin:0 auto}
      .header{text-align:center;border-bottom:2px solid #333;padding-bottom:16px;margin-bottom:20px}
      .header h1{font-size:20px;margin:0 0 4px}
      .header p{color:#666;margin:2px 0;font-size:12px}
      .info-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px}
      .info-box{background:#f9f9f9;border:1px solid #eee;border-radius:8px;padding:12px}
      .info-box .label{font-size:10px;color:#888;margin-bottom:4px}
      .info-box .value{font-size:13px;font-weight:600}
      .info-box .sub{font-size:11px;color:#666}
      table{width:100%;border-collapse:collapse;margin:16px 0}
      th{background:#f5f5f5;font-size:11px;padding:8px;text-align:right;border-bottom:2px solid #ddd}
      td{padding:8px;text-align:right;border-bottom:1px solid #eee;font-size:12px}
      .totals{background:#f9f9f9;border-radius:8px;padding:12px;margin-top:8px}
      .totals .row{display:flex;justify-content:space-between;font-size:12px;padding:3px 0}
      .totals .total-row{font-weight:bold;font-size:14px;border-top:2px solid #333;padding-top:8px;margin-top:4px}
      .notes{background:#fffbeb;border:1px solid #fde68a;border-radius:8px;padding:12px;margin-top:16px;font-size:12px}
      .footer{text-align:center;margin-top:24px;padding-top:12px;border-top:1px solid #eee;font-size:10px;color:#999}
      @media print{body{padding:16px}}
    </style></head><body>
      <div class="header">
        <h1>فاتورة ${order.id}</h1>
        <p>مؤسسة قطع غيار اليمن</p>
        <p>التاريخ: ${order.date}</p>
      </div>
      <div class="info-grid">
        <div class="info-box">
          <div class="label">العميل</div>
          <div class="value">${order.customer}</div>
          <div class="sub">${order.customerType} • ${order.phone}</div>
        </div>
        <div class="info-box">
          <div class="label">عنوان التوصيل</div>
          <div class="value">${order.city}</div>
          <div class="sub">${order.address}</div>
        </div>
      </div>
      <table>
        <thead><tr><th>#</th><th>المنتج</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead>
        <tbody>${order.items.map((item, i) => `<tr><td>${i + 1}</td><td>${item.name}<br><span style="color:#888;font-size:10px">${item.sku}</span></td><td>${item.qty}</td><td>${item.price} ر.س</td><td>${(item.qty * item.price).toLocaleString()} ر.س</td></tr>`).join("")}</tbody>
      </table>
      <div class="totals">
        <div class="row"><span>المنتجات</span><span>${(order.total - order.deliveryFee).toLocaleString()} ر.س</span></div>
        <div class="row"><span>التوصيل</span><span>${order.deliveryFee > 0 ? `${order.deliveryFee} ر.س` : "مجاني"}</span></div>
        <div class="row total-row"><span>الإجمالي</span><span>${order.total.toLocaleString()} ر.س</span></div>
      </div>
      ${order.notes ? `<div class="notes">📝 ${order.notes}</div>` : ""}
      <div class="footer">شكراً لتعاملكم معنا • مؤسسة قطع غيار اليمن</div>
    </body></html>`);
    win.document.close();
    win.print();
  };

  if (!order) return null;

  return (
    <Dialog open={!!order} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto p-4" dir="rtl">
        <DialogHeader className="pb-2">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base">تفاصيل الطلب {order.id}</DialogTitle>
            <Button variant="ghost" size="sm" className="gap-1 text-xs h-7" onClick={handlePrint}>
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
              <p className="text-[10px] text-muted-foreground font-mono" dir="ltr">{order.phone}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-muted/50">
              <p className="text-[10px] text-muted-foreground flex items-center gap-1 mb-0.5"><MapPin className="h-2.5 w-2.5" /> التوصيل</p>
              <p className="text-xs font-medium text-foreground">{order.city}</p>
              <p className="text-[10px] text-muted-foreground">{order.address}</p>
            </div>
          </div>

          {/* Items */}
          <div className="rounded-lg border border-border overflow-hidden">
            <div className="bg-muted/50 px-2.5 py-1.5">
              <p className="text-[11px] font-semibold text-foreground flex items-center gap-1"><Package className="h-3 w-3" /> المنتجات ({order.items.length})</p>
            </div>
            <div className="divide-y divide-border">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between px-2.5 py-2">
                  <div><p className="text-xs font-medium text-foreground">{item.name}</p><p className="text-[10px] text-muted-foreground font-mono">{item.sku}</p></div>
                  <div className="text-left"><p className="text-xs font-semibold text-foreground">{(item.qty * item.price).toLocaleString()} ر.س</p><p className="text-[10px] text-muted-foreground">{item.qty} × {item.price}</p></div>
                </div>
              ))}
            </div>
            <div className="bg-muted/30 px-2.5 py-2 space-y-0.5">
              <div className="flex justify-between text-[11px] text-muted-foreground"><span>المنتجات</span><span>{(order.total - order.deliveryFee).toLocaleString()} ر.س</span></div>
              <div className="flex justify-between text-[11px] text-muted-foreground"><span>التوصيل</span><span>{order.deliveryFee > 0 ? `${order.deliveryFee} ر.س` : "مجاني"}</span></div>
              <div className="flex justify-between text-xs font-bold text-foreground pt-1 border-t border-border"><span>الإجمالي</span><span>{order.total.toLocaleString()} ر.س</span></div>
            </div>
          </div>

          {/* Payment */}
          <div className="p-2.5 rounded-lg bg-muted/50 space-y-1.5">
            <p className="text-[11px] font-semibold text-foreground">معلومات الدفع</p>
            <div className="flex items-center gap-2">
              <CreditCard className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs text-foreground">{order.paymentMethod}</span>
              {order.exchange && <Badge variant="outline" className="text-[9px] h-4 px-1">{order.exchange}</Badge>}
            </div>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${paymentStatusColor[order.paymentStatus]}`}>{order.paymentStatus}</span>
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
                    <div className={`relative z-10 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${isLast ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      <Icon className="h-2.5 w-2.5" />
                    </div>
                    <div className="pt-0.5">
                      <p className={`text-[11px] font-medium ${isLast ? "text-foreground" : "text-muted-foreground"}`}>{step.status}</p>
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
          {order.status !== "مكتمل" && order.status !== "ملغي" && (
            <div className="space-y-2.5 pt-1 border-t border-border">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-foreground">تغيير الحالة</p>
                <Select value={newStatus} onValueChange={(v) => setNewStatus(v as OrderStatus)}>
                  <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>{statuses.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-semibold text-foreground">إضافة ملاحظة</p>
                <Textarea placeholder="أضف ملاحظة..." className="text-xs min-h-[60px]" rows={2} value={orderNote} onChange={(e) => setOrderNote(e.target.value)} />
              </div>

              {order.paymentStatus === "بانتظار التأكيد" && (
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 h-8 text-xs" onClick={() => onPaymentAction(order.id, "مؤكد")}>تأكيد الدفع</Button>
                  <Button size="sm" variant="destructive" className="flex-1 h-8 text-xs" onClick={() => onPaymentAction(order.id, "مرفوض")}>رفض</Button>
                </div>
              )}

              <Button className="w-full h-8 text-xs" onClick={() => {
                if (newStatus && newStatus !== order.status) {
                  onStatusChange(order.id, newStatus as OrderStatus);
                }
              }}>حفظ التغييرات</Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OrderDetailDialog;
