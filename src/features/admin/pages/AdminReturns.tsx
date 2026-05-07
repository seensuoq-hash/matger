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
import { Eye, CheckCircle, XCircle, Clock, Search, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useReturns, logActivity } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";

type ReturnStatus = "جديد" | "مقبول" | "مرفوض";

const statusConfig: Record<string, { icon: any; color: string }> = {
  "جديد": { icon: Clock, color: "bg-warning/10 text-warning" },
  "مقبول": { icon: CheckCircle, color: "bg-primary/10 text-primary" },
  "مرفوض": { icon: XCircle, color: "bg-destructive/10 text-destructive" },
};

const AdminReturns = () => {
  const queryClient = useQueryClient();
  const { data: dbReturns, isLoading } = useReturns();
  const [selected, setSelected] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [search, setSearch] = useState("");
  const [adminNote, setAdminNote] = useState("");

  const returns = (dbReturns || []).map(r => ({
    id: r.return_number,
    _dbId: r.id,
    product: r.product_name,
    reason: r.reason,
    status: r.status,
    date: r.created_at.split("T")[0],
    notes: r.notes,
  }));

  const debouncedSearch = useDebounce(search, 300);
  const filtered = returns.filter(r => {
    const matchStatus = statusFilter === "الكل" || r.status === statusFilter;
    const matchSearch = r.id.includes(debouncedSearch) || r.product.includes(debouncedSearch);
    return matchStatus && matchSearch;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });
  const pending = returns.filter(r => r.status === "جديد").length;

  const handleAction = async (ret: any, action: "مقبول" | "مرفوض") => {
    const { error } = await supabase.from("returns").update({ status: action, notes: adminNote || undefined }).eq("id", ret._dbId);
    if (error) { toast.error("حدث خطأ"); return; }
    await logActivity(`${action === "مقبول" ? "قبول" : "رفض"} مرتجع`, "المرتجعات", `تم ${action === "مقبول" ? "قبول" : "رفض"} طلب إرجاع ${ret.id}`);
    queryClient.invalidateQueries({ queryKey: ["returns"] });
    setSelected(null); setAdminNote("");
    toast.success(action === "مقبول" ? `تم قبول ${ret.id}` : `تم رفض ${ret.id}`);
  };

  if (isLoading) {
    return <AdminLayout><div className="flex items-center justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div></AdminLayout>;
  }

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
            <Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="h-8 text-xs w-full sm:w-36"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="الكل">الكل</SelectItem><SelectItem value="جديد">بانتظار</SelectItem><SelectItem value="مقبول">مقبول</SelectItem><SelectItem value="مرفوض">مرفوض</SelectItem></SelectContent></Select>
          </div>
        </CardContent></Card>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader><TableRow>
                  <TableHead className="text-right text-[11px]">الرقم</TableHead>
                  <TableHead className="text-right text-[11px]">المنتج</TableHead>
                  <TableHead className="text-right hidden sm:table-cell text-[11px]">التاريخ</TableHead>
                  <TableHead className="text-right text-[11px]">الحالة</TableHead>
                  <TableHead className="text-right w-12 text-[11px]">عرض</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {pagination.paginatedItems.length === 0 ? (
                    <TableRow><TableCell colSpan={5} className="p-0"><AdminEmptyState title="لا توجد طلبات إرجاع" description="جرب تغيير البحث أو الفلتر" /></TableCell></TableRow>
                  ) : pagination.paginatedItems.map((ret) => (
                    <TableRow key={ret.id}>
                      <TableCell className="py-2"><span className="text-[10px] font-mono font-medium text-foreground">{ret.id}</span></TableCell>
                      <TableCell className="text-[10px] text-foreground truncate max-w-[100px] py-2">{ret.product}</TableCell>
                      <TableCell className="hidden sm:table-cell text-[10px] text-muted-foreground py-2">{ret.date}</TableCell>
                      <TableCell className="py-2"><span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${(statusConfig[ret.status] || statusConfig["جديد"]).color}`}>{ret.status}</span></TableCell>
                      <TableCell className="py-2"><Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setSelected(ret); setAdminNote(ret.notes || ""); }}><Eye className="h-3 w-3" /></Button></TableCell>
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
                <div className="p-2 rounded-lg bg-muted/50"><p className="text-[9px] text-muted-foreground">المنتج</p><p className="text-xs font-medium text-foreground">{selected.product}</p></div>
                <div className="p-2 rounded-lg bg-muted/50"><p className="text-[9px] text-muted-foreground">السبب</p><p className="text-xs text-foreground">{selected.reason}</p></div>
                {selected.status === "جديد" && (
                  <>
                    <div className="space-y-1"><p className="text-[11px] font-semibold text-foreground">ملاحظات</p><Textarea placeholder="أضف ملاحظة..." className="text-xs" rows={2} value={adminNote} onChange={(e) => setAdminNote(e.target.value)} /></div>
                    <div className="flex gap-1.5">
                      <Button size="sm" className="flex-1 gap-1 h-7 text-[10px]" onClick={() => handleAction(selected, "مقبول")}><CheckCircle className="h-3.5 w-3.5" /> قبول</Button>
                      <Button size="sm" variant="destructive" className="flex-1 gap-1 h-7 text-[10px]" onClick={() => handleAction(selected, "مرفوض")}><XCircle className="h-3.5 w-3.5" /> رفض</Button>
                    </div>
                  </>
                )}
                {selected.status !== "جديد" && (
                  <div className="text-center p-2 rounded-lg bg-muted/50"><span className={`text-xs px-2 py-1 rounded-full font-medium ${(statusConfig[selected.status] || statusConfig["جديد"]).color}`}>{selected.status}</span></div>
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
