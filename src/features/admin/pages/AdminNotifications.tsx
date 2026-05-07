import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminEmptyState from "../components/AdminEmptyState";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Bell, Send, Users, Megaphone, Clock, CheckCircle, Plus, Trash2, Search, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNotifications, useInsertMutation, useDeleteMutation, logActivity } from "@/hooks/useSupabaseQuery";

const typeColors: Record<string, string> = {
  "عرض": "bg-primary/10 text-primary",
  "تحديث طلب": "bg-accent/50 text-accent-foreground",
  "تنبيه": "bg-warning/10 text-warning",
  "عام": "bg-muted text-muted-foreground",
  "info": "bg-primary/10 text-primary",
};

const targetLabels: Record<string, string> = { all: "جميع العملاء", retail: "عملاء التجزئة", workshop: "الورش", government: "الجهات الحكومية", wholesale: "عملاء الجملة" };

interface NotifForm { title: string; message: string; target: string; type: string; }
const emptyForm: NotifForm = { title: "", message: "", target: "all", type: "عرض" };

const AdminNotifications = () => {
  const { data: dbNotifications, isLoading } = useNotifications();
  const insertNotif = useInsertMutation("notifications", { successMessage: "تم إرسال الإشعار" });
  const deleteNotif = useDeleteMutation("notifications", { successMessage: "تم حذف الإشعار" });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState("الكل");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<NotifForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof NotifForm, string>>>({});
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const notifications = (dbNotifications || []).map(n => ({
    id: n.id,
    title: n.title,
    message: n.body,
    target: n.target,
    targetLabel: targetLabels[n.target] || n.target,
    type: n.type,
    status: n.sent ? "مرسل" : "مجدول",
    sentAt: n.created_at.replace("T", " ").slice(0, 16),
  }));

  const debouncedSearch = useDebounce(search, 300);
  const filtered = notifications.filter(n => {
    const matchType = typeFilter === "الكل" || n.type === typeFilter;
    const matchSearch = n.title.includes(debouncedSearch) || n.message.includes(debouncedSearch);
    return matchType && matchSearch;
  });
  const pagination = usePagination(filtered, { pageSize: 6 });

  const handleSend = async (scheduled: boolean) => {
    const newErrors: Partial<Record<keyof NotifForm, string>> = {};
    if (!form.title.trim()) newErrors.title = "العنوان مطلوب";
    if (!form.message.trim()) newErrors.message = "النص مطلوب";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    insertNotif.mutate({ title: form.title.trim(), body: form.message.trim(), target: form.target, type: form.type, sent: !scheduled } as any);
    await logActivity("إرسال إشعار", "الإشعارات", `تم ${scheduled ? "جدولة" : "إرسال"} إشعار "${form.title.trim()}"`);
    setDialogOpen(false); setForm(emptyForm);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    deleteNotif.mutate(deleteTarget.id);
    setDeleteTarget(null);
  };

  if (isLoading) {
    return <AdminLayout><div className="flex items-center justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">إدارة الإشعارات</h1>
            <p className="text-[11px] text-muted-foreground">إرسال وإدارة الإشعارات</p>
          </div>
          <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={() => { setForm(emptyForm); setErrors({}); setDialogOpen(true); }}><Plus className="h-3.5 w-3.5" /> إشعار جديد</Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
          <Card><CardContent className="p-2 text-center"><Bell className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{notifications.length}</p><p className="text-[9px] text-muted-foreground">الإجمالي</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><CheckCircle className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{notifications.filter(n => n.status === "مرسل").length}</p><p className="text-[9px] text-muted-foreground">المرسلة</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><Clock className="h-4 w-4 text-warning mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{notifications.filter(n => n.status === "مجدول").length}</p><p className="text-[9px] text-muted-foreground">المجدولة</p></CardContent></Card>
        </div>

        <Card><CardContent className="p-2">
          <div className="relative">
            <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input placeholder="بحث في الإشعارات..." value={search} onChange={(e) => setSearch(e.target.value)} className="pr-8 h-8 text-xs" />
          </div>
        </CardContent></Card>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {["الكل", "عرض", "تحديث طلب", "تنبيه", "عام"].map((t) => (
            <Button key={t} variant={typeFilter === t ? "default" : "outline"} size="sm" className="text-[10px] h-6 px-2 shrink-0" onClick={() => setTypeFilter(t)}>{t}</Button>
          ))}
        </div>

        <div className="space-y-2">
          {pagination.paginatedItems.length === 0 ? (
            <AdminEmptyState title="لا توجد إشعارات" description="جرب تغيير البحث أو الفلتر" />
          ) : pagination.paginatedItems.map((notif) => (
            <Card key={notif.id} className="overflow-hidden">
              <CardContent className="p-3">
                <div className="flex items-start gap-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><Megaphone className="h-4 w-4 text-primary" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="text-xs font-bold text-foreground">{notif.title}</h3>
                      <span className={`text-[9px] px-1 py-0.5 rounded-full font-medium ${typeColors[notif.type] || typeColors["عام"]}`}>{notif.type}</span>
                      {notif.status === "مجدول" && <Badge variant="outline" className="text-[9px] h-4 gap-0.5"><Clock className="h-2.5 w-2.5" /> مجدول</Badge>}
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{notif.message}</p>
                    <div className="flex items-center gap-2 mt-1 text-[9px] text-muted-foreground">
                      <span>📤 {notif.targetLabel}</span><span>🕐 {notif.sentAt}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive shrink-0" onClick={() => setDeleteTarget(notif)}><Trash2 className="h-3 w-3" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {pagination.totalPages > 1 && <AdminTablePagination {...pagination} />}

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-md" dir="rtl">
            <DialogHeader><DialogTitle className="text-sm">إرسال إشعار جديد</DialogTitle></DialogHeader>
            <div className="space-y-3 pt-1">
              <div className="space-y-1"><Label className="text-[11px]">العنوان</Label><Input placeholder="عرض خاص!" className="h-8 text-xs" value={form.title} onChange={(e) => setForm(f => ({ ...f, title: e.target.value }))} />{errors.title && <p className="text-[10px] text-destructive">{errors.title}</p>}</div>
              <div className="space-y-1"><Label className="text-[11px]">النص</Label><Textarea placeholder="اكتب رسالة الإشعار..." className="text-xs" rows={2} value={form.message} onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))} />{errors.message && <p className="text-[10px] text-destructive">{errors.message}</p>}</div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1"><Label className="text-[11px]">الفئة المستهدفة</Label><Select value={form.target} onValueChange={(v) => setForm(f => ({ ...f, target: v }))}><SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">الكل</SelectItem><SelectItem value="retail">تجزئة</SelectItem><SelectItem value="workshop">الورش</SelectItem><SelectItem value="government">حكومي</SelectItem><SelectItem value="wholesale">جملة</SelectItem></SelectContent></Select></div>
                <div className="space-y-1"><Label className="text-[11px]">النوع</Label><Select value={form.type} onValueChange={(v) => setForm(f => ({ ...f, type: v }))}><SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="عرض">عرض</SelectItem><SelectItem value="تحديث طلب">تحديث</SelectItem><SelectItem value="تنبيه">تنبيه</SelectItem><SelectItem value="عام">عام</SelectItem></SelectContent></Select></div>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1 gap-1 h-8 text-xs" onClick={() => handleSend(false)} disabled={insertNotif.isPending}><Send className="h-3.5 w-3.5" /> إرسال</Button>
                <Button variant="outline" className="gap-1 h-8 text-xs" onClick={() => handleSend(true)} disabled={insertNotif.isPending}><Clock className="h-3.5 w-3.5" /> جدولة</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
          <AlertDialogContent dir="rtl">
            <AlertDialogHeader><AlertDialogTitle className="text-sm">تأكيد الحذف</AlertDialogTitle><AlertDialogDescription className="text-xs">هل أنت متأكد من حذف "{deleteTarget?.title}"؟</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter className="flex-row-reverse gap-2"><AlertDialogCancel className="h-8 text-xs">إلغاء</AlertDialogCancel><AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90 h-8 text-xs">حذف</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
};

export default AdminNotifications;
