import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Crown, Users } from "lucide-react";

interface AddAdminDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidates: any[];
  newAdminUserId: string;
  onNewAdminUserIdChange: (userId: string) => void;
  newAdminRole: "admin" | "moderator";
  onNewAdminRoleChange: (role: "admin" | "moderator") => void;
  onAssignRole: () => void;
}

export const AddAdminDialog: React.FC<AddAdminDialogProps> = ({
  open,
  onOpenChange,
  candidates,
  newAdminUserId,
  onNewAdminUserIdChange,
  newAdminRole,
  onNewAdminRoleChange,
  onAssignRole,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" className="rounded-xl text-xs font-bold gap-1.5 h-9 w-full sm:w-auto">
          <Users className="w-3.5 h-3.5" />
          إضافة مشرف جديد
        </Button>
      </DialogTrigger>
      <DialogContent dir="rtl" className="rounded-2xl max-w-md">
        <DialogHeader>
          <DialogTitle className="text-base font-bold flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-500" />
            ترقية مستخدم إلى فريق الإدارة
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            حدد المستخدم المطلوب والرتبة الإدارية لمنحه صلاحيات الوصول
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">اختر المستخدم المسجل</label>
            <Select value={newAdminUserId} onValueChange={onNewAdminUserIdChange}>
              <SelectTrigger className="rounded-xl text-xs h-10">
                <SelectValue placeholder="اختر من قائمة العملاء المسجلين..." />
              </SelectTrigger>
              <SelectContent className="max-h-56">
                {candidates.map((cand: any) => (
                  <SelectItem key={cand.id} value={cand.id} className="text-xs">
                    {cand.full_name} ({cand.phone || "بدون هاتف"})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-[10px] text-muted-foreground">
              المستخدم يجب أن يكون مسجلاً في النظام بحساب بريد إلكتروني.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">الرتبة الممنوحة</label>
            <Select value={newAdminRole} onValueChange={(v: any) => onNewAdminRoleChange(v)}>
              <SelectTrigger className="rounded-xl text-xs h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin" className="text-xs">
                  👑 مدير نظام كامل (Admin) - وصول لكافة الخصائص
                </SelectItem>
                <SelectItem value="moderator" className="text-xs">
                  🛡️ مشرف محتوى ومبيعات (Moderator) - صلاحيات تشغيلية
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="rounded-xl text-xs"
          >
            إلغاء
          </Button>
          <Button size="sm" onClick={onAssignRole} className="rounded-xl text-xs font-bold">
            تأكيد الترقية ومنح الصلاحيات
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
