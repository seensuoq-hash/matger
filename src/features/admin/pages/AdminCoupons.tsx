import { useState } from "react";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { useCoupons, useInsertMutation, useUpdateMutation, useDeleteMutation, logActivity } from "@/hooks/useSupabaseQuery";
import CouponStatsCards from "../components/coupons/CouponStatsCards";
import CouponFormDialog, { CouponForm } from "../components/coupons/CouponFormDialog";
import CouponsGrid from "../components/coupons/CouponsGrid";

const emptyForm: CouponForm = {
  code: "",
  type: "percentage",
  value: "",
  minOrder: "",
  maxUses: "",
  expiresAt: "",
  active: true,
};

const AdminCoupons = () => {
  const { data: coupons, isLoading } = useCoupons();
  const insertCoupon = useInsertMutation("coupons", { successMessage: "تم إنشاء الكوبون" });
  const updateCoupon = useUpdateMutation("coupons", { successMessage: "تم تحديث الكوبون" });
  const deleteCoupon = useDeleteMutation("coupons", { successMessage: "تم حذف الكوبون" });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);
  const [form, setForm] = useState<CouponForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof CouponForm, string>>>({});

  const list = coupons || [];
  const pagination = usePagination(list, { pageSize: 8 });
  const activeCoupons = list.filter((c) => c.active).length;
  const totalUsage = list.reduce((a, c) => a + (Number(c.used_count) || 0), 0);
  const expiredCoupons = list.filter((c) => c.expires_at && new Date(c.expires_at) < new Date()).length;

  const handleOpenAdd = () => {
    setEditingCoupon(null);
    setForm(emptyForm);
    setErrors({});
    setDialogOpen(true);
  };

  const handleOpenEdit = (coupon: any) => {
    setEditingCoupon(coupon);
    setForm({
      code: coupon.code,
      type: coupon.discount_type,
      value: String(coupon.discount_value),
      minOrder: String(coupon.min_order || 0),
      maxUses: String(coupon.max_uses || 0),
      expiresAt: coupon.expires_at?.split("T")[0] || "",
      active: coupon.active,
    });
    setErrors({});
    setDialogOpen(true);
  };

  const handleSave = () => {
    const newErrors: Partial<Record<keyof CouponForm, string>> = {};
    if (!form.code.trim()) newErrors.code = "كود الكوبون مطلوب";
    if (!form.value || parseFloat(form.value) <= 0) newErrors.value = "القيمة مطلوبة";
    if (!form.expiresAt) newErrors.expiresAt = "تاريخ الانتهاء مطلوب";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const row = {
      code: form.code.toUpperCase().trim(),
      discount_type: form.type,
      discount_value: parseFloat(form.value),
      min_order: parseFloat(form.minOrder) || 0,
      max_uses: parseInt(form.maxUses) || 0,
      expires_at: form.expiresAt ? new Date(form.expiresAt).toISOString() : null,
      active: form.active,
    };

    if (editingCoupon) {
      updateCoupon.mutate({ id: editingCoupon.id, ...row });
      logActivity("تعديل كوبون", "الكوبونات", `تم تحديث ${form.code}`);
    } else {
      insertCoupon.mutate(row as any);
      logActivity("إنشاء كوبون", "الكوبونات", `تم إنشاء ${form.code}`);
    }
    setDialogOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteCoupon.mutate(deleteTarget.id);
    logActivity("حذف كوبون", "الكوبونات", `تم حذف ${deleteTarget.code}`);
    setDeleteTarget(null);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`تم نسخ "${code}"`);
  };

  const handleToggleActive = (coupon: any) => {
    updateCoupon.mutate({ id: coupon.id, active: !coupon.active });
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="space-y-3">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-64" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">إدارة الكوبونات</h1>
            <p className="text-[11px] text-muted-foreground">
              {list.length} كوبون • {activeCoupons} نشط
            </p>
          </div>
          <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={handleOpenAdd}>
            <Plus className="h-3.5 w-3.5" /> كوبون جديد
          </Button>
        </div>

        {/* Stats */}
        <CouponStatsCards
          activeCount={activeCoupons}
          totalUsage={totalUsage}
          expiredCount={expiredCoupons}
        />

        {/* Grid */}
        <Card>
          <CardContent className="p-0">
            <CouponsGrid
              coupons={pagination.paginatedItems}
              onCopyCode={handleCopyCode}
              onEdit={handleOpenEdit}
              onDelete={setDeleteTarget}
              onToggleActive={handleToggleActive}
            />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        {/* Create / Edit Dialog */}
        <CouponFormDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          isEditing={!!editingCoupon}
          form={form}
          setForm={setForm}
          errors={errors}
          onSave={handleSave}
        />

        {/* Delete Dialog */}
        <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
          <AlertDialogContent dir="rtl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-sm">تأكيد الحذف</AlertDialogTitle>
              <AlertDialogDescription className="text-xs">
                هل أنت متأكد من حذف "{deleteTarget?.code}"؟
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-row-reverse gap-2">
              <AlertDialogCancel className="h-8 text-xs">إلغاء</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 h-8 text-xs"
              >
                حذف
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
};

export default AdminCoupons;
