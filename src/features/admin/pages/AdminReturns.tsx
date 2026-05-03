import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminEmptyState from "../components/AdminEmptyState";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Eye, CheckCircle, XCircle, Clock, Search } from "lucide-react";
import { toast } from "sonner";

type ReturnStatus = "بانتظار المراجعة" | "مقبول" | "مرفوض";
interface ReturnRequest { id: string; orderId: string; customer: string; product: string; reason: string; status: ReturnStatus; date: string; amount: number; adminNote?: string; }

const initialReturns: ReturnRequest[] = [
  { id: "RET-101", orderId: "ORD-1020", customer: "أحمد محمد", product: "بواجي NGK إيريديوم", reason: "المنتج لا يتوافق مع السيارة", status: "بانتظار المراجعة", date: "2026-04-01", amount: 90 },
  { id: "RET-100", orderId: "ORD-1018", customer: "خالد سعيد", product: "فلتر هواء تويوتا", reason: "المنتج تالف أو معيب", status: "بانتظار المراجعة", date: "2026-03-31", amount: 50 },
  { id: "RET-099", orderId: "ORD-1015", customer: "ورشة الأمين", product: "تيل فرامل سيراميك", reason: "تم إرسال منتج خاطئ", status: "مقبول", date: "2026-03-29", amount: 100 },
  { id: "RET-098", orderId: "ORD-1010", customer: "علي حسين", product: "مساعدات KYB", reason: "وجدت سعر أفضل", status: "مرفوض", date: "2026-03-28", amount: 250, adminNote: "السبب غير مقبول حسب سياسة الإرجاع" },
  { id: "RET-097", orderId: "ORD-1008", customer: "مركز الوفاء", product: "سير مروحة تويوتا", reason: "المنتج لا يتوافق مع السيارة", status: "بانتظار المراجعة", date: "2026-03-27", amount: 35 },
  { id: "RET-096", orderId: "ORD-1005", customer: "تجارة العولقي", product: "فلتر زيت بوش", reason: "المنتج تالف أو معيب", status: "مقبول", date: "2026-03-25", amount: 40 },
];

const statusConfig: Record<ReturnStatus, { icon: any; color: string }> = {
  "بانتظار المراجعة": { icon: Clock, color: "bg-warning/10 text-warning" },
  "مقبول": { icon: CheckCircle, color: "bg-primary/10 text-primary" },
  "مرفوض": { icon: XCircle, color: "bg-destructive/10 text-destructive" },
};

const AdminReturns = () => {
  const [returns, setReturns] = useState<ReturnRequest[]>(initialReturns);
  const [selected, setSelected] = useState<ReturnRequest | null>(null);
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [search, setSearch] = useState("");
  const [adminNote, setAdminNote] = useState("");

  const debouncedSearch = useDebounce(search, 300);
  const filtered = returns.filter(r => {
    const matchStatus = statusFilter === "الكل" || r.status === statusFilter;
    const matchSearch = r.id.includes(debouncedSearch) || r.customer.includes(debouncedSearch) || r.product.includes(debouncedSearch);
    return matchStatus && matchSearch;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });
  const pending = returns.filter(r => r.status === "بانتظار المراجعة").length;

  const handleAction = (returnId: string, action: "مقبول" | "مرفوض") => {
    setReturns(prev => prev.map(r => r.id === returnId ? { ...r, status: action, adminNote: adminNote || undefined } : r));
    setSelected(null); setAdminNote("");
    toast.success(action === "مقبول" ? `تم قبول ${returnId}` : `تم رفض ${returnId}`);
  };

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">إدارة المرتجعات</h1>
          <p className="text-[11px] text-muted-foreground">{returns.length} طلب • {pending} بانتظار المراجعة</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Card><CardContent className="p-2 text-center"><Clock className="h-4 w-4 text-warning mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{pending}</p><p className="text-[9px] text-muted-foreground">بانتظار</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><CheckCircle className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{returns.filter(r => r.status === "مقبول").length}</p><p className="text-[9px] text-muted-foreground">مقبول</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><XCircle className="h-4 w-4 text-destructive mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{returns.filter(r => r.status === "مرفوض").length}</p><p className="text-[9px] text-muted-foreground">مرفوض</p></CardContent></Card>
        </div>

        <Card><CardContent className="p-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1"><Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" /><Input placeholder="بحث..." value={search} onChange={(e) => setSearch(e.target.value)} className="pr-8 h-8 text-xs" /></div>
            <Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="h-8 text-xs w-full sm:w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="الكل">الكل</SelectItem><SelectItem value="بانتظار المراجعة">بانتظار</SelectItem><SelectItem value="مقبول">مقبول</SelectItem><SelectItem value="مرفوض">مرفوض</SelectItem></SelectContent></Select>
          </div>
        </CardContent></Card>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader><TableRow>
                  <TableHead className="text-right text-[11px]">الطلب</TableHead>
                  <TableHead className="text-right text-[11px]">العميل</TableHead>
                  <TableHead className="text-right hidden sm:table-cell text-[11px]">المنتج</TableHead>
                  <TableHead className="text-right text-[11px]">المبلغ</TableHead>
                  <TableHead className="text-right text-[11px]">الحالة</TableHead>
                  <TableHead className="text-right w-12 text-[11px]">عرض</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {pagination.paginatedItems.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="p-0"><AdminEmptyState title="لا توجد طلبات إرجاع" description="جرب تغيير البحث أو الفلتر" /></TableCell></TableRow>
                  ) : pagination.paginatedItems.map((ret) => (
                    <TableRow key={ret.id}>
                      <TableCell className="py-2"><span className="text-[10px] font-mono font-medium text-foreground">{ret.id}</span><p className="text-[9px] text-muted-foreground">{ret.date}</p></TableCell>
                      <TableCell className="text-xs text-foreground py-2">{ret.customer}</TableCell>
                      <TableCell className="hidden sm:table-cell text-[10px] text-muted-foreground truncate max-w-[100px] py-2">{ret.product}</TableCell>
                      <TableCell className="text-xs font-semibold text-foreground py-2">{ret.amount} ر.س</TableCell>
                      <TableCell className="py-2"><span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${statusConfig[ret.status].color}`}>{ret.status}</span></TableCell>
                      <TableCell className="py-2"><Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setSelected(ret); setAdminNote(ret.adminNote || ""); }}><Eye className="h-3 w-3" /></Button></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <DialogContent className="max-w-sm" dir="rtl">
            <DialogHeader><DialogTitle className="text-sm">طلب إرجاع {selected?.id}</DialogTitle></DialogHeader>
            {selected && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded-lg bg-muted/50"><p className="text-[9px] text-muted-foreground">الطلب</p><p className="text-xs font-mono font-medium text-foreground">{selected.orderId}</p></div>
                  <div className="p-2 rounded-lg bg-muted/50"><p className="text-[9px] text-muted-foreground">المبلغ</p><p className="text-xs font-bold text-foreground">{selected.amount} ر.س</p></div>
                </div>
                <div className="p-2 rounded-lg bg-muted/50"><p className="text-[9px] text-muted-foreground">المنتج</p><p className="text-xs font-medium text-foreground">{selected.product}</p></div>
                <div className="p-2 rounded-lg bg-muted/50"><p className="text-[9px] text-muted-foreground">السبب</p><p className="text-xs text-foreground">{selected.reason}</p></div>
                {selected.adminNote && selected.status !== "بانتظار المراجعة" && (
                  <div className="p-2 rounded-lg border border-primary/30 bg-primary/5"><p className="text-[10px] font-semibold text-primary">📝 ملاحظة</p><p className="text-xs text-foreground mt-0.5">{selected.adminNote}</p></div>
                )}
                {selected.status === "بانتظار المراجعة" && (
                  <>
                    <div className="space-y-1"><p className="text-[11px] font-semibold text-foreground">ملاحظات</p><Textarea placeholder="أضف ملاحظة..." className="text-xs" rows={2} value={adminNote} onChange={(e) => setAdminNote(e.target.value)} /></div>
                    <div className="flex gap-1.5">
                      <Button size="sm" className="flex-1 gap-1 h-7 text-[10px]" onClick={() => handleAction(selected.id, "مقبول")}><CheckCircle className="h-3.5 w-3.5" /> قبول</Button>
                      <Button size="sm" variant="destructive" className="flex-1 gap-1 h-7 text-[10px]" onClick={() => handleAction(selected.id, "مرفوض")}><XCircle className="h-3.5 w-3.5" /> رفض</Button>
                    </div>
                  </>
                )}
                {selected.status !== "بانتظار المراجعة" && (
                  <div className="text-center p-2 rounded-lg bg-muted/50"><span className={`text-xs px-2 py-1 rounded-full font-medium ${statusConfig[selected.status].color}`}>{selected.status}</span></div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminReturns;
