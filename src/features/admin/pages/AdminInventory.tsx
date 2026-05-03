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
import { Package, AlertTriangle, TrendingDown, TrendingUp, Search, ArrowUpDown, Eye, PackagePlus, PackageMinus, History, Bell } from "lucide-react";
import { toast } from "sonner";

type StockStatus = "متوفر" | "مخزون منخفض" | "نفد المخزون";
interface InventoryItem {
  id: string; name: string; sku: string; category: string;
  currentStock: number; minStock: number; maxStock: number;
  status: StockStatus; lastRestocked: string; avgMonthlySales: number;
  daysUntilOut: number | null; warehouse: string;
}
interface StockMovement { date: string; type: "إضافة" | "خصم" | "تعديل"; quantity: number; note: string; }

const getStatus = (current: number, min: number): StockStatus => {
  if (current === 0) return "نفد المخزون";
  if (current <= min) return "مخزون منخفض";
  return "متوفر";
};

const initialItems: InventoryItem[] = [
  { id: "1", name: "بواجي NGK إيريديوم", sku: "NGK-IR-5", category: "محرك", currentStock: 156, minStock: 20, maxStock: 300, status: "متوفر", lastRestocked: "2026-03-28", avgMonthlySales: 89, daysUntilOut: 52, warehouse: "المستودع الرئيسي" },
  { id: "2", name: "تيل فرامل سيراميك", sku: "BRK-CER-01", category: "فرامل", currentStock: 8, minStock: 15, maxStock: 100, status: "مخزون منخفض", lastRestocked: "2026-03-15", avgMonthlySales: 54, daysUntilOut: 4, warehouse: "المستودع الرئيسي" },
  { id: "3", name: "فلتر هواء تويوتا كامري", sku: "FLT-AIR-TC", category: "فلاتر", currentStock: 0, minStock: 10, maxStock: 80, status: "نفد المخزون", lastRestocked: "2026-03-01", avgMonthlySales: 67, daysUntilOut: null, warehouse: "المستودع الرئيسي" },
  { id: "4", name: "مساعدات KYB أمامية", sku: "KYB-F-001", category: "تعليق", currentStock: 34, minStock: 10, maxStock: 60, status: "متوفر", lastRestocked: "2026-03-20", avgMonthlySales: 42, daysUntilOut: 24, warehouse: "مستودع عدن" },
  { id: "5", name: "فلتر زيت بوش", sku: "BSH-OIL-03", category: "فلاتر", currentStock: 12, minStock: 15, maxStock: 120, status: "مخزون منخفض", lastRestocked: "2026-03-22", avgMonthlySales: 87, daysUntilOut: 4, warehouse: "المستودع الرئيسي" },
  { id: "6", name: "شمعات LED هيونداي", sku: "LED-HY-01", category: "إنارة", currentStock: 45, minStock: 10, maxStock: 80, status: "متوفر", lastRestocked: "2026-03-25", avgMonthlySales: 32, daysUntilOut: 42, warehouse: "المستودع الرئيسي" },
  { id: "7", name: "سير مروحة تويوتا", sku: "BLT-FN-TC", category: "محرك", currentStock: 0, minStock: 8, maxStock: 50, status: "نفد المخزون", lastRestocked: "2026-02-28", avgMonthlySales: 15, daysUntilOut: null, warehouse: "مستودع عدن" },
  { id: "8", name: "هوبات فرامل خلفية", sku: "BRK-DSC-R", category: "فرامل", currentStock: 22, minStock: 10, maxStock: 60, status: "متوفر", lastRestocked: "2026-03-18", avgMonthlySales: 18, daysUntilOut: 36, warehouse: "المستودع الرئيسي" },
];

const statusConfig: Record<StockStatus, string> = {
  "متوفر": "bg-primary/10 text-primary",
  "مخزون منخفض": "bg-warning/10 text-warning",
  "نفد المخزون": "bg-destructive/10 text-destructive",
};

const movementTypeStyle: Record<string, string> = {
  "إضافة": "bg-primary/10 text-primary",
  "خصم": "bg-destructive/10 text-destructive",
  "تعديل": "bg-accent text-accent-foreground",
};

const AdminInventory = () => {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [adjustDialog, setAdjustDialog] = useState<InventoryItem | null>(null);
  const [adjustType, setAdjustType] = useState<"إضافة" | "خصم">("إضافة");
  const [adjustQty, setAdjustQty] = useState("");
  const [adjustNote, setAdjustNote] = useState("");
  const [movements, setMovements] = useState<Record<string, StockMovement[]>>({
    "1": [
      { date: "2026-04-01 14:30", type: "خصم", quantity: 5, note: "طلب ORD-1024" },
      { date: "2026-03-28 09:00", type: "إضافة", quantity: 100, note: "استلام شحنة جديدة" },
    ],
  });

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

  const handleAdjust = () => {
    if (!adjustDialog || !adjustQty || parseInt(adjustQty) <= 0) { toast.error("أدخل كمية صحيحة"); return; }
    const qty = parseInt(adjustQty);
    const now = new Date().toISOString().replace("T", " ").slice(0, 16);
    setItems(prev => prev.map(item => {
      if (item.id !== adjustDialog.id) return item;
      const newStock = adjustType === "إضافة" ? item.currentStock + qty : Math.max(0, item.currentStock - qty);
      return { ...item, currentStock: newStock, status: getStatus(newStock, item.minStock), daysUntilOut: newStock > 0 && item.avgMonthlySales > 0 ? Math.round((newStock / item.avgMonthlySales) * 30) : null, lastRestocked: adjustType === "إضافة" ? now.split(" ")[0] : item.lastRestocked };
    }));
    setMovements(prev => ({ ...prev, [adjustDialog.id]: [{ date: now, type: adjustType, quantity: qty, note: adjustNote || `${adjustType} مخزون يدوي` }, ...(prev[adjustDialog.id] || [])] }));
    toast.success(`تم ${adjustType} ${qty} وحدة من "${adjustDialog.name}"`);
    setAdjustDialog(null); setAdjustQty(""); setAdjustNote("");
  };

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
            <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 shrink-0 gap-1"><Bell className="h-3 w-3" /> طلب توريد</Button>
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
                  <TableHead className="text-right hidden sm:table-cell text-[11px]">نفاد متوقع</TableHead>
                  <TableHead className="text-right hidden md:table-cell text-[11px]">المستودع</TableHead>
                  <TableHead className="text-right text-[11px]">الحالة</TableHead>
                  <TableHead className="text-right w-16 text-[11px]">إجراء</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {pagination.paginatedItems.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="p-0"><AdminEmptyState title="لا توجد منتجات مطابقة" description="جرب تغيير البحث أو الفلتر" /></TableCell></TableRow>
                  ) : pagination.paginatedItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="py-2"><p className="text-xs font-medium text-foreground truncate max-w-[140px]">{item.name}</p><p className="text-[10px] text-muted-foreground font-mono">{item.sku}</p></TableCell>
                      <TableCell className="py-2"><p className="text-xs font-bold text-foreground">{item.currentStock}<span className="text-[10px] text-muted-foreground font-normal">/{item.maxStock}</span></p><Progress value={Math.min((item.currentStock / item.maxStock) * 100, 100)} className="h-1 w-16" /></TableCell>
                      <TableCell className="hidden sm:table-cell py-2">{item.daysUntilOut !== null ? <span className={`text-xs font-medium ${item.daysUntilOut <= 7 ? "text-destructive" : item.daysUntilOut <= 14 ? "text-warning" : "text-foreground"}`}>{item.daysUntilOut} يوم</span> : <span className="text-[10px] text-destructive font-medium">نفد</span>}</TableCell>
                      <TableCell className="hidden md:table-cell py-2"><span className="text-[10px] text-muted-foreground">{item.warehouse}</span></TableCell>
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

        {/* Detail dialog */}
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
                {(movements[selectedItem.id] || []).length > 0 && (
                  <div>
                    <p className="text-[11px] font-semibold text-foreground mb-1.5 flex items-center gap-1"><History className="h-3 w-3" /> سجل الحركة</p>
                    <div className="space-y-1.5">
                      {(movements[selectedItem.id] || []).map((m, i) => (
                        <div key={i} className="flex items-center gap-2 p-1.5 rounded-lg bg-muted/30 text-[10px]">
                          <span className={`h-5 w-5 rounded-full flex items-center justify-center text-[9px] font-bold ${movementTypeStyle[m.type]}`}>{m.type === "إضافة" ? "+" : m.type === "خصم" ? "-" : "~"}</span>
                          <div className="flex-1 min-w-0"><p className="text-foreground">{m.note}</p><p className="text-[9px] text-muted-foreground">{m.date}</p></div>
                          <span className={`font-bold ${m.type === "إضافة" ? "text-primary" : "text-destructive"}`}>{m.type === "إضافة" ? "+" : ""}{m.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Adjust stock dialog */}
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
                <Button className="w-full h-8 text-xs" onClick={handleAdjust}>تأكيد التعديل</Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminInventory;
