import { useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus, Edit, Trash2, FolderOpen, Package, GripVertical, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useCategories, useInsertMutation, useUpdateMutation, useDeleteMutation, logActivity } from "@/hooks/useSupabaseQuery";

interface CatForm { name: string; nameEn: string; icon: string; active: boolean; }
const emptyForm: CatForm = { name: "", nameEn: "", icon: "", active: true };

const AdminCategories = () => {
  const { data: dbCategories, isLoading } = useCategories();
  const insertCat = useInsertMutation("categories", { successMessage: "تم إضافة الفئة" });
  const updateCat = useUpdateMutation("categories", { successMessage: "تم تحديث الفئة" });
  const deleteCat = useDeleteMutation("categories", { successMessage: "تم حذف الفئة" });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);
  const [form, setForm] = useState<CatForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof CatForm, string>>>({});

  const categories = dbCategories || [];
  const parentCategories = categories.filter(c => !c.parent_id);
  const getSubcategories = (parentId: string) => categories.filter(c => c.parent_id === parentId);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [subDialogOpen, setSubDialogOpen] = useState<string | null>(null);
  const [subName, setSubName] = useState("");

  const handleOpenAdd = () => { setEditingCat(null); setForm(emptyForm); setErrors({}); setDialogOpen(true); };
  const handleOpenEdit = (cat: any) => { setEditingCat(cat); setForm({ name: cat.name, nameEn: cat.name_en || "", icon: cat.icon || "", active: cat.active }); setErrors({}); setDialogOpen(true); };

  const handleSave = async () => {
    const newErrors: Partial<Record<keyof CatForm, string>> = {};
    if (!form.name.trim()) newErrors.name = "اسم الفئة مطلوب";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    if (editingCat) {
      updateCat.mutate({ id: editingCat.id, name: form.name.trim(), name_en: form.nameEn.trim(), icon: form.icon.trim(), active: form.active });
      await logActivity("تعديل فئة", "الفئات", `تم تعديل فئة "${form.name.trim()}"`);
    } else {
      insertCat.mutate({ name: form.name.trim(), name_en: form.nameEn.trim(), icon: form.icon.trim(), active: form.active, sort_order: parentCategories.length + 1 } as any);
      await logActivity("إضافة فئة", "الفئات", `تم إضافة فئة "${form.name.trim()}"`);
    }
    setDialogOpen(false);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    deleteCat.mutate(deleteTarget.id);
    await logActivity("حذف فئة", "الفئات", `تم حذف فئة "${deleteTarget.name}"`);
    setDeleteTarget(null);
  };

  const handleAddSubcategory = async (catId: string) => {
    if (!subName.trim()) { toast.error("اسم الفئة الفرعية مطلوب"); return; }
    insertCat.mutate({ name: subName.trim(), parent_id: catId, sort_order: 0 } as any);
    setSubName(""); setSubDialogOpen(null);
  };

  const handleDeleteSub = (subId: string) => { deleteCat.mutate(subId); };

  if (isLoading) {
    return <AdminLayout><div className="flex items-center justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">إدارة الفئات</h1>
            <p className="text-[11px] text-muted-foreground">{parentCategories.length} فئة رئيسية</p>
          </div>
          <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={handleOpenAdd}><Plus className="h-3.5 w-3.5" /> فئة جديدة</Button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Card><CardContent className="p-2 text-center"><FolderOpen className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{parentCategories.length}</p><p className="text-[9px] text-muted-foreground">فئة رئيسية</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><FolderOpen className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{categories.filter(c => c.parent_id).length}</p><p className="text-[9px] text-muted-foreground">فئة فرعية</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><Package className="h-4 w-4 text-warning mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{categories.length}</p><p className="text-[9px] text-muted-foreground">الإجمالي</p></CardContent></Card>
        </div>

        <div className="space-y-2">
          {parentCategories.map((cat) => {
            const subs = getSubcategories(cat.id);
            return (
              <Card key={cat.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex items-center gap-2 p-3 cursor-pointer hover:bg-muted/30 transition-colors" onClick={() => setExpandedCat(expandedCat === cat.id ? null : cat.id)}>
                    <GripVertical className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                    <span className="text-lg">{cat.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-xs font-bold text-foreground">{cat.name}</h3>
                        {cat.name_en && <span className="text-[10px] text-muted-foreground">({cat.name_en})</span>}
                        {!cat.active && <Badge variant="outline" className="text-[9px] h-4">معطل</Badge>}
                      </div>
                      <p className="text-[10px] text-muted-foreground">{subs.length} فرعية</p>
                    </div>
                    <div className="flex gap-0.5">
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e) => { e.stopPropagation(); handleOpenEdit(cat); }}><Edit className="h-3 w-3" /></Button>
                      <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={(e) => { e.stopPropagation(); setDeleteTarget(cat); }}><Trash2 className="h-3 w-3" /></Button>
                    </div>
                  </div>
                  {expandedCat === cat.id && (
                    <div className="border-t border-border bg-muted/20 p-2 space-y-1.5">
                      {subs.map((sub) => (
                        <div key={sub.id} className="flex items-center gap-2 p-2 rounded-lg bg-background">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          <span className="text-xs text-foreground flex-1">{sub.name}</span>
                          <Button variant="ghost" size="icon" className="h-5 w-5 text-destructive" onClick={() => handleDeleteSub(sub.id)}><Trash2 className="h-2.5 w-2.5" /></Button>
                        </div>
                      ))}
                      <Button variant="outline" size="sm" className="w-full text-[10px] gap-1 h-7" onClick={() => { setSubDialogOpen(cat.id); setSubName(""); }}><Plus className="h-3 w-3" /> فئة فرعية</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-xs" dir="rtl">
            <DialogHeader><DialogTitle className="text-sm">{editingCat ? "تعديل الفئة" : "إضافة فئة جديدة"}</DialogTitle></DialogHeader>
            <div className="space-y-3 pt-1">
              <div className="space-y-1"><Label className="text-[11px]">اسم الفئة (عربي)</Label><Input placeholder="فرامل" className="h-8 text-xs" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />{errors.name && <p className="text-[10px] text-destructive">{errors.name}</p>}</div>
              <div className="space-y-1"><Label className="text-[11px]">اسم الفئة (إنجليزي)</Label><Input placeholder="Brakes" dir="ltr" className="h-8 text-xs" value={form.nameEn} onChange={(e) => setForm(f => ({ ...f, nameEn: e.target.value }))} /></div>
              <div className="space-y-1"><Label className="text-[11px]">الأيقونة (Emoji)</Label><Input placeholder="🔴" className="text-center text-lg h-8" value={form.icon} onChange={(e) => setForm(f => ({ ...f, icon: e.target.value }))} /></div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50"><Label className="text-xs">تفعيل الفئة</Label><Switch checked={form.active} onCheckedChange={(v) => setForm(f => ({ ...f, active: v }))} /></div>
              <Button className="w-full h-8 text-xs" onClick={handleSave} disabled={insertCat.isPending || updateCat.isPending}>{editingCat ? "حفظ" : "إضافة"}</Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={!!subDialogOpen} onOpenChange={() => setSubDialogOpen(null)}>
          <DialogContent className="max-w-xs" dir="rtl">
            <DialogHeader><DialogTitle className="text-sm">إضافة فئة فرعية</DialogTitle></DialogHeader>
            <div className="space-y-3 pt-1">
              <div className="space-y-1"><Label className="text-[11px]">اسم الفئة الفرعية</Label><Input placeholder="تيل فرامل" className="h-8 text-xs" value={subName} onChange={(e) => setSubName(e.target.value)} /></div>
              <Button className="w-full h-8 text-xs" onClick={() => subDialogOpen && handleAddSubcategory(subDialogOpen)} disabled={insertCat.isPending}>إضافة</Button>
            </div>
          </DialogContent>
        </Dialog>

        <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
          <AlertDialogContent dir="rtl">
            <AlertDialogHeader><AlertDialogTitle className="text-sm">تأكيد الحذف</AlertDialogTitle><AlertDialogDescription className="text-xs">هل أنت متأكد من حذف "{deleteTarget?.name}"؟</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter className="flex-row-reverse gap-2"><AlertDialogCancel className="h-8 text-xs">إلغاء</AlertDialogCancel><AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90 h-8 text-xs">حذف</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
};

export default AdminCategories;
