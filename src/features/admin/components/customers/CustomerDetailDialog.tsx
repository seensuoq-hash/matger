import { SignedUrlImage, SignedUrlLink } from "@/components/shared/SignedUrl";
import { Customer, statusColors } from "./CustomerTypes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ShieldCheck, ShieldX, ExternalLink, Award, Crown } from "lucide-react";
import { customerTypes } from "@/data/yemenData";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Props {
  customer: Customer | null;
  onClose: () => void;
  onActivate: (id: string) => void;
  onSuspend: (id: string) => void;
  onBan: (customer: Customer) => void;
  onChangeType?: (id: string, type: string) => void;
}

const CustomerDetailDialog = ({ customer, onClose, onActivate, onSuspend, onBan, onChangeType }: Props) => {
  const isSuperOrAdmin =
    customer?.systemRole === "admin" ||
    customer?.systemRole === "super_admin" ||
    customer?.phone === "779816860";

  return (
  <Dialog open={!!customer} onOpenChange={onClose}>
    <DialogContent className="max-w-sm" dir="rtl">
      <DialogHeader>
        <DialogTitle className="text-sm font-bold">بيانات العميل والتحقق</DialogTitle>
      </DialogHeader>
      {customer && (
        <div className="space-y-3">
          <div className="text-center p-3 rounded-xl bg-muted/50">
            <span className="text-2xl">
              {customerTypes.find((ct) => ct.type === customer.type)?.icon || "👤"}
            </span>
            <p className="text-sm font-bold text-foreground mt-1">{customer.name}</p>
            {isSuperOrAdmin ? (
              <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800 text-[10px] gap-1 font-bold my-1">
                <Crown className="w-3 h-3 text-amber-500" /> مدير النظام العام (Super Admin)
              </Badge>
            ) : (
              <p className="text-xs text-muted-foreground">{customer.typeLabel}</p>
            )}
            <div>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium mt-1 inline-block ${
                  statusColors[customer.status]
                }`}
              >
                {customer.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 rounded-lg bg-muted/50">
              <p className="text-[10px] text-muted-foreground">الهاتف</p>
              <p className="text-xs font-medium text-foreground" dir="ltr">
                {customer.phone || "—"}
              </p>
            </div>
            <div className="p-2 rounded-lg bg-muted/50">
              <p className="text-[10px] text-muted-foreground">المدينة</p>
              <p className="text-xs font-medium text-foreground">{customer.city || "—"}</p>
            </div>
            <div className="p-2 rounded-lg bg-muted/50">
              <p className="text-[10px] text-muted-foreground">الطلبات</p>
              <p className="text-xs font-bold text-foreground">{customer.totalOrders}</p>
            </div>
            <div className="p-2 rounded-lg bg-muted/50">
              <p className="text-[10px] text-muted-foreground">الإنفاق</p>
              <p className="text-xs font-bold text-foreground">
                {customer.totalSpent.toLocaleString()} ر.س
              </p>
            </div>
          </div>

          {/* Change Tier - using canonical discount percentages from data */}
          {onChangeType && (
            <div className="p-2.5 rounded-xl border border-border bg-background space-y-1">
              <label className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
                <Award className="w-3 h-3 text-warning" /> فئة العميل (نسبة الخصم)
              </label>
              <Select value={customer.type} onValueChange={(val) => onChangeType(customer.id, val)}>
                <SelectTrigger className="h-7 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent dir="rtl">
                  {customerTypes.map((t) => (
                    <SelectItem key={t.type} value={t.type} className="text-xs">
                      {t.icon} {t.label} (خصم {t.discountPercent}%)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {customer.document && (
            <div className="p-2.5 rounded-xl border border-primary/30 bg-primary/5 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold text-primary">📄 مستند التوثيق / السجل التجاري</p>
                <SignedUrlLink
                  fileRef={customer.document}
                  className="text-[10px] text-primary font-bold hover:underline flex items-center gap-0.5"
                >
                  <ExternalLink className="w-3 h-3" /> فتح المستند
                </SignedUrlLink>
              </div>
              <div className="mt-1 rounded-lg overflow-hidden border max-h-28">
                <SignedUrlImage
                  fileRef={customer.document}
                  alt="Document"
                  className="w-full h-24 object-cover"
                  onError={(e) => {
                    // Hide the broken image gracefully
                    (e.currentTarget.parentElement as HTMLElement | null)?.classList.add("hidden");
                  }}
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5 pt-1">
            <p className="text-[11px] font-semibold text-foreground">إجراءات الحساب</p>
            {isSuperOrAdmin ? (
              <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-center">
                <p className="text-[11px] text-amber-700 dark:text-amber-300 font-bold flex items-center justify-center gap-1">
                  <Crown className="w-3.5 h-3.5 text-amber-500" />
                  حساب مدير النظام الرئيسي محمي ضد الإيقاف أو الحظر
                </p>
              </div>
            ) : (
              <div className="flex gap-1.5">
                {customer.status !== "نشط" && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-1 text-[10px] h-7 bg-success/10 hover:bg-success/20 text-success border-success/30"
                    onClick={() => onActivate(customer.id)}
                  >
                    <ShieldCheck className="h-3 w-3" /> تفعيل وقبول
                  </Button>
                )}
                {customer.status !== "معلق" && customer.status !== "محظور" && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-[10px] h-7"
                    onClick={() => onSuspend(customer.id)}
                  >
                    تعليق
                  </Button>
                )}
                {customer.status !== "محظور" && (
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1 gap-1 text-[10px] h-7"
                    onClick={() => onBan(customer)}
                  >
                    <ShieldX className="h-3 w-3" /> حظر
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </DialogContent>
  </Dialog>
  );
};

export default CustomerDetailDialog;