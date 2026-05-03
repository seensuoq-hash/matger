import { Customer, statusColors } from "./CustomerTypes";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ShieldCheck, ShieldX } from "lucide-react";
import { customerTypes } from "@/data/yemenData";

interface Props {
  customer: Customer | null;
  onClose: () => void;
  onActivate: (id: string) => void;
  onSuspend: (id: string) => void;
  onBan: (customer: Customer) => void;
}

const CustomerDetailDialog = ({ customer, onClose, onActivate, onSuspend, onBan }: Props) => (
  <Dialog open={!!customer} onOpenChange={onClose}>
    <DialogContent className="max-w-sm" dir="rtl">
      <DialogHeader><DialogTitle className="text-sm">بيانات العميل</DialogTitle></DialogHeader>
      {customer && (
        <div className="space-y-3">
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <span className="text-2xl">{customerTypes.find(ct => ct.type === customer.type)?.icon}</span>
            <p className="text-sm font-bold text-foreground mt-1">{customer.name}</p>
            <p className="text-xs text-muted-foreground">{customer.typeLabel}</p>
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium mt-1 inline-block ${statusColors[customer.status]}`}>{customer.status}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 rounded-lg bg-muted/50"><p className="text-[10px] text-muted-foreground">الهاتف</p><p className="text-xs font-medium text-foreground" dir="ltr">{customer.phone}</p></div>
            <div className="p-2 rounded-lg bg-muted/50"><p className="text-[10px] text-muted-foreground">المدينة</p><p className="text-xs font-medium text-foreground">{customer.city}</p></div>
            <div className="p-2 rounded-lg bg-muted/50"><p className="text-[10px] text-muted-foreground">الطلبات</p><p className="text-xs font-bold text-foreground">{customer.totalOrders}</p></div>
            <div className="p-2 rounded-lg bg-muted/50"><p className="text-[10px] text-muted-foreground">الإنفاق</p><p className="text-xs font-bold text-foreground">{customer.totalSpent.toLocaleString()} ر.س</p></div>
          </div>
          {customer.document && (
            <div className="p-2 rounded-lg border border-primary/30 bg-primary/5">
              <p className="text-[11px] font-semibold text-primary">📄 مستند التحقق</p>
              <p className="text-xs text-foreground mt-0.5">{customer.document}</p>
            </div>
          )}
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-foreground">إجراءات الحساب</p>
            <div className="flex gap-1.5">
              {customer.status !== "نشط" && (
                <Button size="sm" variant="outline" className="flex-1 gap-1 text-[10px] h-7" onClick={() => onActivate(customer.id)}>
                  <ShieldCheck className="h-3 w-3" /> تفعيل
                </Button>
              )}
              {customer.status !== "معلق" && customer.status !== "محظور" && (
                <Button size="sm" variant="outline" className="flex-1 text-[10px] h-7" onClick={() => onSuspend(customer.id)}>تعليق</Button>
              )}
              {customer.status !== "محظور" && (
                <Button size="sm" variant="destructive" className="flex-1 gap-1 text-[10px] h-7" onClick={() => onBan(customer)}>
                  <ShieldX className="h-3 w-3" /> حظر
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </DialogContent>
  </Dialog>
);

export default CustomerDetailDialog;
