import { useState } from "react";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminEmptyState from "../components/AdminEmptyState";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Tag, Copy, Trash2, Edit, TicketPercent, Calendar, Users } from "lucide-react";
import { toast } from "sonner";
import { useCoupons, useInsertMutation, useUpdateMutation, useDeleteMutation, logActivity } from "@/hooks/useSupabaseQuery";

interface CouponForm { code: string; type: "percentage" | "fixed"; value: string; minOrder: string; maxUses: string; expiresAt: string; active: boolean; }
const emptyForm: CouponForm = { code: "", type: "percentage", value: "", minOrder: "", maxUses: "", expiresAt: "", active: true };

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
  const activeCoupons = list.filter(c => c.active).length;
  const totalUsage = list.reduce((a, c) => a + c.used_count, 0);

  const handleOpenAdd = () => { setEditingCoupon(null); setForm(emptyForm); setErrors({}); setDialogOpen(true); };
  const handleOpenEdit = (coupon: any) => {
    setEditingCoupon(coupon);
    setForm({ code: coupon.code, type: coupon.discount_type, value: String(coupon.discount_value), minOrder: String(coupon.min_order || 0), maxUses: String(coupon.max_uses || 0), expiresAt: coupon.expires_at?.split("T")[0] || "", active: coupon.active });
    setErrors({}); setDialogOpen(true);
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

  const handleCopyCode = (code: string) => { navigator.clipboard.writeText(code); toast.success(`تم نسخ "${code}"`); };
  const handleToggleActive = (coupon: any) => {
    updateCoupon.mutate({ id: coupon.id, active: !coupon.active });
  };

  if (isLoading) return <AdminLayout><div className="space-y-3"><Skeleton className="h-8 w-48" /><Skeleton className="h-64" /></div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">إدارة الكوبونات</h1>
            <p className="text-[11px] text-muted-foreground">{list.length} كوبون • {activeCoupons} نشط</p>
          </div>
          <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={handleOpenAdd}><Plus className="h-3.5 w-3.5" /> كوبون جديد</Button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Card><CardContent className="p-2 text-center"><TicketPercent className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{activeCoupons}</p><p className="text-[9px] text-muted-foreground">نشطة</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><Users className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{totalUsage}</p><p className="text-[9px] text-muted-foreground">استخدام</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><Calendar className="h-4 w-4 text-warning mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{list.filter(c => c.expires_at && new Date(c.expires_at) < new Date()).length}</p><p className="text-[9px] text-muted-foreground">منتهية</p></CardContent></Card>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader><TableRow>
                  <TableHead className="text-right text-[11px]">الكوبون</TableHead>
                  <TableHead className="text-right text-[11px]">الخصم</TableHead>
                  <TableHead className="text-right hidden sm:table-cell text-[11px]">الاستخدام</TableHead>
                  <TableHead className="text-right text-[11px]">الحالة</TableHead>
                  <TableHead className="text-right w-20 text-[11px]">إجراء</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {pagination.paginatedItems.length === 0 ? (
                    <TableRow><TableCell colSpan={5} className="p-0"><AdminEmptyState title="لا توجد كوبونات" description="أنشئ كوبون خصم جديد" /></TableCell></TableRow>
                  ) : pagination.paginatedItems.map((coupon) => (
                    <TableRow key={coupon.id}>
                      <TableCell className="py-2">
                        <div className="flex items-center gap-1.5">
                          <div className="h-7 w-7 rounded bg-primary/10 flex items-center justify-center"><Tag className="h-3.5 w-3.5 text-primary" /></div>
                          <div><p className="text-[11px] font-mono font-bold text-foreground" dir="ltr">{coupon.code}</p><p className="text-[9px] text-muted-foreground">حتى {coupon.expires_at?.split("T")[0]}</p></div>
                        </div>
                      </TableCell>
                      <TableCell className="py-2">
                        <span className="text-xs font-semibold text-foreground">{coupon.discount_type === "percentage" ? `${coupon.discount_value}%` : `${coupon.discount_value} ر.س`}</span>
                        {Number(coupon.min_order) > 0 && <p className="text-[9px] text-muted-foreground">فوق {coupon.min_order}</p>}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell py-2">
                        <p className="text-[10px] text-foreground">{coupon.used_count}/{coupon.max_uses || "∞"}</p>
                      </TableCell>
                      <TableCell className="py-2">
                        <Badge variant={coupon.active ? "default" : "secondary"} className="text-[9px] h-5 cursor-pointer" onClick={() => handleToggleActive(coupon)}>
                          {coupon.active ? "نشط" : "معطل"}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-2">
                        <div className="flex gap-0.5">
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopyCode(coupon.code)}><Copy className="h-3 w-3" /></Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleOpenEdit(coupon)}><Edit className="h-3 w-3" /></Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => setDeleteTarget(coupon)}><Trash2 className="h-3 w-3" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto" dir="rtl">
            <DialogHeader><DialogTitle className="text-sm">{editingCoupon ? "تعديل الكوبون" : "إنشاء كوبون جديد"}</DialogTitle></DialogHeader>
            <div className="space-y-3 pt-1">
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1"><Label className="text-[11px]">كود الكوبون</Label><Input placeholder="BRAKE20" className="font-mono uppercase h-8 text-xs" dir="ltr" value={form.code} onChange={(e) => setForm(f => ({ ...f, code: e.target.value }))} />{errors.code && <p className="text-[10px] text-destructive">{errors.code}</p>}</div>
                <div className="space-y-1"><Label className="text-[11px]">نوع الخصم</Label><Select value={form.type} onValueChange={(v) => setForm(f => ({ ...f, type: v as "percentage" | "fixed" }))}><SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="percentage">نسبة %</SelectItem><SelectItem value="fixed">مبلغ ثابت</SelectItem></SelectContent></Select></div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1"><Label className="text-[11px]">قيمة الخصم</Label><Input type="number" placeholder="20" className="h-8 text-xs" value={form.value} onChange={(e) => setForm(f => ({ ...f, value: e.target.value }))} />{errors.value && <p className="text-[10px] text-destructive">{errors.value}</p>}</div>
                <div className="space-y-1"><Label className="text-[11px]">الحد الأدنى (ر.س)</Label><Input type="number" placeholder="200" className="h-8 text-xs" value={form.minOrder} onChange={(e) => setForm(f => ({ ...f, minOrder: e.target.value }))} /></div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1"><Label className="text-[11px]">الحد الأقصى</Label><Input type="number" placeholder="100" className="h-8 text-xs" value={form.maxUses} onChange={(e) => setForm(f => ({ ...f, maxUses: e.target.value }))} /></div>
                <div className="space-y-1"><Label className="text-[11px]">تاريخ الانتهاء</Label><Input type="date" className="h-8 text-xs" value={form.expiresAt} onChange={(e) => setForm(f => ({ ...f, expiresAt: e.target.value }))} />{errors.expiresAt && <p className="text-[10px] text-destructive">{errors.expiresAt}</p>}</div>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50"><Label className="text-xs">تفعيل</Label><Switch checked={form.active} onCheckedChange={(v) => setForm(f => ({ ...f, active: v }))} /></div>
              <Button className="w-full h-8 text-xs" onClick={handleSave}>{editingCoupon ? "حفظ" : "إنشاء"}</Button>
            </div>
          </DialogContent>
        </Dialog>

        <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
          <AlertDialogContent dir="rtl">
            <AlertDialogHeader><AlertDialogTitle className="text-sm">تأكيد الحذف</AlertDialogTitle><AlertDialogDescription className="text-xs">هل أنت متأكد من حذف "{deleteTarget?.code}"؟</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter className="flex-row-reverse gap-2"><AlertDialogCancel className="h-8 text-xs">إلغاء</AlertDialogCancel><AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90 h-8 text-xs">حذف</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
};

export default AdminCoupons;
