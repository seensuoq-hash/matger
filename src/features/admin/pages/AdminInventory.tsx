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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Package, AlertTriangle, TrendingDown, TrendingUp, Search, ArrowUpDown, Eye, PackagePlus, PackageMinus, Bell, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useProducts, useUpdateMutation, logActivity } from "@/hooks/useSupabaseQuery";

type StockStatus = "متوفر" | "مخزون منخفض" | "نفد المخزون";

const getStatus = (current: number, min: number): StockStatus => {
  if (current === 0) return "نفد المخزون";
  if (current <= min) return "مخزون منخفض";
  return "متوفر";
};

const statusConfig: Record<StockStatus, string> = {
  "متوفر": "bg-primary/10 text-primary",
  "مخزون منخفض": "bg-warning/10 text-warning",
  "نفد المخزون": "bg-destructive/10 text-destructive",
};

const AdminInventory = () => {
  const { data: products, isLoading } = useProducts();
  const updateProduct = useUpdateMutation("products", { successMessage: "تم تحديث المخزون" });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [adjustDialog, setAdjustDialog] = useState<any>(null);
  const [adjustType, setAdjustType] = useState<"إضافة" | "خصم">("إضافة");
  const [adjustQty, setAdjustQty] = useState("");
  const [adjustNote, setAdjustNote] = useState("");

  const items = (products || []).map(p => ({
    id: p.id,
    name: p.name,
    sku: p.sku,
    category: p.category,
    currentStock: p.stock_qty,
    minStock: p.min_stock,
    maxStock: p.min_stock * 10,
    status: getStatus(p.stock_qty, p.min_stock),
  }));

  const debouncedSearch = useDebounce(search, 300);
  const filtered = items.filter((item) => {
    const matchSearch = item.name.includes(debouncedSearch) || item.sku.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchStatus = statusFilter === "الكل" || item.status === statusFilter;
    return matchSearch && matchStatus;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });
  const outOfStock = items.filter(i => i.status === "نفد المخزون").length;
  const lowStock = items.filter(i => i.status === "مخزون منخفض").length;
  const totalValue = items.reduce((a, i) => a + i.currentStock, 0);

  const handleAdjust = async () => {
    if (!adjustDialog || !adjustQty || parseInt(adjustQty) <= 0) { toast.error("أدخل كمية صحيحة"); return; }
    const qty = parseInt(adjustQty);
    const newStock = adjustType === "إضافة" ? adjustDialog.currentStock + qty : Math.max(0, adjustDialog.currentStock - qty);
    updateProduct.mutate({ id: adjustDialog.id, stock_qty: newStock, in_stock: newStock > 0 });
    await logActivity(`${adjustType} مخزون`, "المنتجات", `${adjustType} ${qty} وحدة من "${adjustDialog.name}"`);
    setAdjustDialog(null); setAdjustQty(""); setAdjustNote("");
  };

  if (isLoading) {
    return <AdminLayout><div className="flex items-center justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">إدارة المخزون</h1>
          <p className="text-[11px] text-muted-foreground">تتبع الكميات وتنبيهات النفاد</p>
        </div>

        {(outOfStock > 0 || lowStock > 0) && (
          <div className="p-2 rounded-lg border border-destructive/30 bg-destructive/5 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive shrink-0" />
            <div className="flex-1">
              <p className="text-xs font-medium text-foreground">تنبيه المخزون</p>
              <p className="text-[10px] text-muted-foreground">
                {outOfStock > 0 && `${outOfStock} نفد`}{outOfStock > 0 && lowStock > 0 && " • "}{lowStock > 0 && `${lowStock} منخفض`}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <Card><CardContent className="p-2 text-center"><Package className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{totalValue.toLocaleString()}</p><p className="text-[9px] text-muted-foreground">إجمالي القطع</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><TrendingUp className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{items.filter(i => i.status === "متوفر").length}</p><p className="text-[9px] text-muted-foreground">متوفرة</p></CardContent></Card>
          <Card className={lowStock > 0 ? "border-warning/40" : ""}><CardContent className="p-2 text-center"><TrendingDown className="h-4 w-4 text-warning mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{lowStock}</p><p className="text-[9px] text-muted-foreground">منخفض</p></CardContent></Card>
          <Card className={outOfStock > 0 ? "border-destructive/50" : ""}><CardContent className="p-2 text-center"><AlertTriangle className="h-4 w-4 text-destructive mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{outOfStock}</p><p className="text-[9px] text-muted-foreground">نفد</p></CardContent></Card>
        </div>

        <Card><CardContent className="p-2"><div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1"><Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" /><Input placeholder="بحث بالاسم أو SKU..." value={search} onChange={(e) => setSearch(e.target.value)} className="pr-8 h-8 text-xs" /></div>
          <Select value={statusFilter} onValueChange={setStatusFilter}><SelectTrigger className="w-full sm:w-36 h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="الكل">جميع الحالات</SelectItem><SelectItem value="متوفر">متوفر</SelectItem><SelectItem value="مخزون منخفض">مخزون منخفض</SelectItem><SelectItem value="نفد المخزون">نفد المخزون</SelectItem></SelectContent></Select>
        </div></CardContent></Card>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader><TableRow>
                  <TableHead className="text-right text-[11px]">المنتج</TableHead>
                  <TableHead className="text-right text-[11px]">المخزون</TableHead>
                  <TableHead className="text-right hidden sm:table-cell text-[11px]">الفئة</TableHead>
                  <TableHead className="text-right text-[11px]">الحالة</TableHead>
                  <TableHead className="text-right w-16 text-[11px]">إجراء</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {pagination.paginatedItems.length === 0 ? (
                    <TableRow><TableCell colSpan={5} className="p-0"><AdminEmptyState title="لا توجد منتجات مطابقة" description="جرب تغيير البحث أو الفلتر" /></TableCell></TableRow>
                  ) : pagination.paginatedItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="py-2"><p className="text-xs font-medium text-foreground truncate max-w-[140px]">{item.name}</p><p className="text-[10px] text-muted-foreground font-mono">{item.sku}</p></TableCell>
                      <TableCell className="py-2"><p className="text-xs font-bold text-foreground">{item.currentStock}<span className="text-[10px] text-muted-foreground font-normal">/{item.maxStock}</span></p><Progress value={Math.min((item.currentStock / item.maxStock) * 100, 100)} className="h-1 w-16" /></TableCell>
                      <TableCell className="hidden sm:table-cell py-2"><span className="text-[10px] text-muted-foreground">{item.category}</span></TableCell>
                      <TableCell className="py-2"><span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${statusConfig[item.status]}`}>{item.status}</span></TableCell>
                      <TableCell className="py-2"><div className="flex gap-0.5">
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setSelectedItem(item)}><Eye className="h-3 w-3" /></Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setAdjustDialog(item); setAdjustType("إضافة"); setAdjustQty(""); setAdjustNote(""); }}><ArrowUpDown className="h-3 w-3" /></Button>
                      </div></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent className="max-w-sm max-h-[85vh] overflow-y-auto" dir="rtl">
            <DialogHeader><DialogTitle className="text-sm">تفاصيل المخزون</DialogTitle></DialogHeader>
            {selectedItem && (
              <div className="space-y-3">
                <div className="text-center p-3 rounded-lg bg-muted/50"><Package className="h-6 w-6 text-primary mx-auto mb-1" /><p className="text-xs font-bold text-foreground">{selectedItem.name}</p><p className="text-[10px] text-muted-foreground font-mono">{selectedItem.sku}</p></div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[{ l: "الحالي", v: selectedItem.currentStock }, { l: "الأدنى", v: selectedItem.minStock }, { l: "الأقصى", v: selectedItem.maxStock }].map(d => (
                    <div key={d.l} className="p-2 rounded-lg bg-muted/50 text-center"><p className="text-[9px] text-muted-foreground">{d.l}</p><p className="text-xs font-bold text-foreground">{d.v}</p></div>
                  ))}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={!!adjustDialog} onOpenChange={() => setAdjustDialog(null)}>
          <DialogContent className="max-w-xs" dir="rtl">
            <DialogHeader><DialogTitle className="text-sm">تعديل الكمية</DialogTitle></DialogHeader>
            {adjustDialog && (
              <div className="space-y-3">
                <div className="p-2 rounded-lg bg-muted/50 text-center"><p className="text-xs font-bold text-foreground">{adjustDialog.name}</p><p className="text-[10px] text-muted-foreground">المخزون الحالي: {adjustDialog.currentStock}</p></div>
                <div className="grid grid-cols-2 gap-1.5">
                  <Button variant={adjustType === "إضافة" ? "default" : "outline"} className="gap-1 h-10 flex-col" onClick={() => setAdjustType("إضافة")}><PackagePlus className="h-4 w-4 text-primary" /><span className="text-[9px]">إضافة</span></Button>
                  <Button variant={adjustType === "خصم" ? "default" : "outline"} className="gap-1 h-10 flex-col" onClick={() => setAdjustType("خصم")}><PackageMinus className="h-4 w-4 text-destructive" /><span className="text-[9px]">خصم</span></Button>
                </div>
                <div className="space-y-1"><Label className="text-[11px]">الكمية</Label><Input type="number" placeholder="0" min="1" className="h-8 text-xs" value={adjustQty} onChange={(e) => setAdjustQty(e.target.value)} /></div>
                <div className="space-y-1"><Label className="text-[11px]">ملاحظة</Label><Input placeholder="سبب التعديل..." className="h-8 text-xs" value={adjustNote} onChange={(e) => setAdjustNote(e.target.value)} /></div>
                <Button className="w-full h-8 text-xs" onClick={handleAdjust} disabled={updateProduct.isPending}>تأكيد التعديل</Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminInventory;
