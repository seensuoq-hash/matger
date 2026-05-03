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
import { Plus, Tag, Copy, Trash2, Edit, TicketPercent, Calendar, Users } from "lucide-react";
import { toast } from "sonner";

interface Coupon { id: string; code: string; type: "percentage" | "fixed"; value: number; minOrder: number; maxUses: number; usedCount: number; target: string; targetLabel: string; expiresAt: string; active: boolean; }
interface CouponForm { code: string; type: "percentage" | "fixed"; value: string; minOrder: string; maxUses: string; expiresAt: string; target: string; active: boolean; }
const emptyForm: CouponForm = { code: "", type: "percentage", value: "", minOrder: "", maxUses: "", expiresAt: "", target: "all", active: true };
const targetLabels: Record<string, string> = { all: "الكل", retail: "تجزئة", workshop: "الورش", government: "حكومي", wholesale: "جملة" };

const initialCoupons: Coupon[] = [
  { id: "CP001", code: "BRAKE20", type: "percentage", value: 20, minOrder: 200, maxUses: 100, usedCount: 45, target: "all", targetLabel: "الكل", expiresAt: "2026-04-30", active: true },
  { id: "CP002", code: "WORKSHOP10", type: "percentage", value: 10, minOrder: 500, maxUses: 50, usedCount: 22, target: "workshop", targetLabel: "الورش", expiresAt: "2026-05-15", active: true },
  { id: "CP003", code: "FLAT50", type: "fixed", value: 50, minOrder: 300, maxUses: 200, usedCount: 180, target: "all", targetLabel: "الكل", expiresAt: "2026-04-10", active: true },
  { id: "CP004", code: "GOV15", type: "percentage", value: 15, minOrder: 1000, maxUses: 30, usedCount: 8, target: "government", targetLabel: "حكومي", expiresAt: "2026-06-01", active: true },
  { id: "CP005", code: "WELCOME", type: "percentage", value: 5, minOrder: 0, maxUses: 1000, usedCount: 350, target: "retail", targetLabel: "تجزئة", expiresAt: "2026-12-31", active: false },
];

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Coupon | null>(null);
  const [form, setForm] = useState<CouponForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof CouponForm, string>>>({});

  const pagination = usePagination(coupons, { pageSize: 8 });
  const activeCoupons = coupons.filter(c => c.active).length;
  const totalUsage = coupons.reduce((a, c) => a + c.usedCount, 0);

  const handleOpenAdd = () => { setEditingCoupon(null); setForm(emptyForm); setErrors({}); setDialogOpen(true); };
  const handleOpenEdit = (coupon: Coupon) => { setEditingCoupon(coupon); setForm({ code: coupon.code, type: coupon.type, value: coupon.value.toString(), minOrder: coupon.minOrder.toString(), maxUses: coupon.maxUses.toString(), expiresAt: coupon.expiresAt, target: coupon.target, active: coupon.active }); setErrors({}); setDialogOpen(true); };

  const handleSave = () => {
    const newErrors: Partial<Record<keyof CouponForm, string>> = {};
    if (!form.code.trim()) newErrors.code = "كود الكوبون مطلوب";
    if (!form.value || parseFloat(form.value) <= 0) newErrors.value = "القيمة مطلوبة";
    if (!form.expiresAt) newErrors.expiresAt = "تاريخ الانتهاء مطلوب";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    if (editingCoupon) {
      setCoupons(prev => prev.map(c => c.id === editingCoupon.id ? { ...c, code: form.code.toUpperCase().trim(), type: form.type, value: parseFloat(form.value), minOrder: parseFloat(form.minOrder) || 0, maxUses: parseInt(form.maxUses) || 100, expiresAt: form.expiresAt, target: form.target, targetLabel: targetLabels[form.target], active: form.active } : c));
      toast.success("تم تحديث الكوبون");
    } else {
      setCoupons(prev => [{ id: `CP-${Date.now()}`, code: form.code.toUpperCase().trim(), type: form.type, value: parseFloat(form.value), minOrder: parseFloat(form.minOrder) || 0, maxUses: parseInt(form.maxUses) || 100, usedCount: 0, expiresAt: form.expiresAt, target: form.target, targetLabel: targetLabels[form.target], active: form.active }, ...prev]);
      toast.success("تم إنشاء الكوبون");
    }
    setDialogOpen(false);
  };

  const handleDelete = () => { if (!deleteTarget) return; setCoupons(prev => prev.filter(c => c.id !== deleteTarget.id)); toast.success(`تم حذف "${deleteTarget.code}"`); setDeleteTarget(null); };
  const handleCopyCode = (code: string) => { navigator.clipboard.writeText(code); toast.success(`تم نسخ "${code}"`); };
  const handleToggleActive = (id: string) => { setCoupons(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c)); toast.success("تم تحديث الحالة"); };

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">إدارة الكوبونات</h1>
            <p className="text-[11px] text-muted-foreground">{coupons.length} كوبون • {activeCoupons} نشط</p>
          </div>
          <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={handleOpenAdd}><Plus className="h-3.5 w-3.5" /> كوبون جديد</Button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Card><CardContent className="p-2 text-center"><TicketPercent className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{activeCoupons}</p><p className="text-[9px] text-muted-foreground">نشطة</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><Users className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{totalUsage}</p><p className="text-[9px] text-muted-foreground">استخدام</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><Calendar className="h-4 w-4 text-warning mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{coupons.filter(c => new Date(c.expiresAt) < new Date()).length}</p><p className="text-[9px] text-muted-foreground">منتهية</p></CardContent></Card>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader><TableRow>
                  <TableHead className="text-right text-[11px]">الكوبون</TableHead>
                  <TableHead className="text-right text-[11px]">الخصم</TableHead>
                  <TableHead className="text-right hidden sm:table-cell text-[11px]">الاستخدام</TableHead>
                  <TableHead className="text-right hidden md:table-cell text-[11px]">الفئة</TableHead>
                  <TableHead className="text-right text-[11px]">الحالة</TableHead>
                  <TableHead className="text-right w-20 text-[11px]">إجراء</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {pagination.paginatedItems.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="p-0"><AdminEmptyState title="لا توجد كوبونات" description="أنشئ كوبون خصم جديد" /></TableCell></TableRow>
                  ) : pagination.paginatedItems.map((coupon) => (
                    <TableRow key={coupon.id}>
                      <TableCell className="py-2">
                        <div className="flex items-center gap-1.5">
                          <div className="h-7 w-7 rounded bg-primary/10 flex items-center justify-center"><Tag className="h-3.5 w-3.5 text-primary" /></div>
                          <div><p className="text-[11px] font-mono font-bold text-foreground" dir="ltr">{coupon.code}</p><p className="text-[9px] text-muted-foreground">حتى {coupon.expiresAt}</p></div>
                        </div>
                      </TableCell>
                      <TableCell className="py-2">
                        <span className="text-xs font-semibold text-foreground">{coupon.type === "percentage" ? `${coupon.value}%` : `${coupon.value} ر.س`}</span>
                        {coupon.minOrder > 0 && <p className="text-[9px] text-muted-foreground">فوق {coupon.minOrder}</p>}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell py-2">
                        <p className="text-[10px] text-foreground">{coupon.usedCount}/{coupon.maxUses}</p>
                        <div className="h-1 w-14 bg-muted rounded-full mt-0.5 overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${(coupon.usedCount / coupon.maxUses) * 100}%` }} /></div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell py-2"><Badge variant="outline" className="text-[9px] h-4">{coupon.targetLabel}</Badge></TableCell>
                      <TableCell className="py-2">
                        <Badge variant={coupon.active ? "default" : "secondary"} className="text-[9px] h-5 cursor-pointer" onClick={() => handleToggleActive(coupon.id)}>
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
              <div className="space-y-1"><Label className="text-[11px]">الفئة المستهدفة</Label><Select value={form.target} onValueChange={(v) => setForm(f => ({ ...f, target: v }))}><SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">الكل</SelectItem><SelectItem value="retail">تجزئة</SelectItem><SelectItem value="workshop">الورش</SelectItem><SelectItem value="government">حكومي</SelectItem><SelectItem value="wholesale">جملة</SelectItem></SelectContent></Select></div>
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
