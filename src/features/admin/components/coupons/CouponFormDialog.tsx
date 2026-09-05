import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface CouponForm {
  code: string;
  type: "percentage" | "fixed";
  value: string;
  minOrder: string;
  maxUses: string;
  expiresAt: string;
  active: boolean;
}

interface CouponFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isEditing: boolean;
  form: CouponForm;
  setForm: React.Dispatch<React.SetStateAction<CouponForm>>;
  errors: Partial<Record<keyof CouponForm, string>>;
  onSave: () => void;
}

export const CouponFormDialog = ({
  open,
  onOpenChange,
  isEditing,
  form,
  setForm,
  errors,
  onSave,
}: CouponFormDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-sm">
            {isEditing ? "تعديل الكوبون" : "إنشاء كوبون جديد"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 pt-1">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-[11px]">كود الكوبون</Label>
              <Input
                placeholder="BRAKE20"
                className="font-mono uppercase h-8 text-xs"
                dir="ltr"
                value={form.code}
                onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
              />
              {errors.code && <p className="text-[10px] text-destructive">{errors.code}</p>}
            </div>
            <div className="space-y-1">
              <Label className="text-[11px]">نوع الخصم</Label>
              <Select
                value={form.type}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, type: v as "percentage" | "fixed" }))
                }
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentage">نسبة %</SelectItem>
                  <SelectItem value="fixed">مبلغ ثابت</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-[11px]">قيمة الخصم</Label>
              <Input
                type="number"
                placeholder="20"
                className="h-8 text-xs"
                value={form.value}
                onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
              />
              {errors.value && <p className="text-[10px] text-destructive">{errors.value}</p>}
            </div>
            <div className="space-y-1">
              <Label className="text-[11px]">الحد الأدنى (ر.س)</Label>
              <Input
                type="number"
                placeholder="200"
                className="h-8 text-xs"
                value={form.minOrder}
                onChange={(e) => setForm((f) => ({ ...f, minOrder: e.target.value }))}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label className="text-[11px]">الحد الأقصى</Label>
              <Input
                type="number"
                placeholder="100"
                className="h-8 text-xs"
                value={form.maxUses}
                onChange={(e) => setForm((f) => ({ ...f, maxUses: e.target.value }))}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px]">تاريخ الانتهاء</Label>
              <Input
                type="date"
                className="h-8 text-xs"
                value={form.expiresAt}
                onChange={(e) => setForm((f) => ({ ...f, expiresAt: e.target.value }))}
              />
              {errors.expiresAt && (
                <p className="text-[10px] text-destructive">{errors.expiresAt}</p>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
            <Label className="text-xs">تفعيل</Label>
            <Switch
              checked={form.active}
              onCheckedChange={(v) => setForm((f) => ({ ...f, active: v }))}
            />
          </div>
          <Button className="w-full h-8 text-xs" onClick={onSave}>
            {isEditing ? "حفظ" : "إنشاء"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CouponFormDialog;
