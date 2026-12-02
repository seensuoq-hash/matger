import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useProducts } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import InventoryStatsCards from "../components/inventory/InventoryStatsCards";
import InventoryAdjustDialog from "../components/inventory/InventoryAdjustDialog";
import InventoryDetailDialog from "../components/inventory/InventoryDetailDialog";
import InventoryGrid from "../components/inventory/InventoryGrid";

type StockStatus = "متوفر" | "مخزون منخفض" | "نفد المخزون";

const getStatus = (current: number, min: number): StockStatus => {
  if (current === 0) return "نفد المخزون";
  if (current <= min) return "مخزون منخفض";
  return "متوفر";
};

const AdminInventory = () => {
  const queryClient = useQueryClient();
  const { data: products, isLoading } = useProducts();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [adjustDialog, setAdjustDialog] = useState<any>(null);
  const [adjustType, setAdjustType] = useState<"إضافة" | "خصم">("إضافة");
  const [adjustQty, setAdjustQty] = useState("");
  const [adjustNote, setAdjustNote] = useState("");

  const items = (products || []).map((p) => ({
    id: p.id,
    name: p.name,
    sku: p.sku,
    category: p.category,
    currentStock: p.stock_qty ?? 0,
    minStock: p.min_stock ?? 0,
    maxStock: (p.min_stock ?? 0) * 10,
    status: getStatus(p.stock_qty, p.min_stock),
  }));

  const debouncedSearch = useDebounce(search, 300);
  const filtered = items.filter((item) => {
    const matchSearch =
      item.name.includes(debouncedSearch) ||
      item.sku.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchStatus = statusFilter === "الكل" || item.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const pagination = usePagination(filtered, { pageSize: 8 });
  const outOfStock = items.filter((i) => i.status === "نفد المخزون").length;
  const lowStock = items.filter((i) => i.status === "مخزون منخفض").length;
  const totalValue = items.reduce((a, i) => a + (Number(i.currentStock) || 0), 0);

  const handleAdjust = async () => {
    if (!adjustDialog || !adjustQty || parseInt(adjustQty) <= 0) {
      toast.error("أدخل كمية صحيحة");
      return;
    }
    const qty = parseInt(adjustQty);
    const change = adjustType === "إضافة" ? qty : -qty;

    try {
      const { error } = await supabase.rpc("adjust_inventory", {
        p_product_id: adjustDialog.id,
        p_quantity_change: change,
        p_reason: `${adjustType} مخزون يدوي`,
        p_note: adjustNote.trim() || null,
      });
      if (error) throw error;
      toast.success("تم تسوية المخزون وتسجيل حركة الجرد بنجاح");
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["inventory_movements"] });
      setAdjustDialog(null);
      setAdjustQty("");
      setAdjustNote("");
    } catch (err: any) {
      toast.error(err.message || "فشلت عملية تعديل المخزون");
    }
  };

  const handleOpenAdjust = (item: any) => {
    setAdjustDialog(item);
    setAdjustType("إضافة");
    setAdjustQty("");
    setAdjustNote("");
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">إدارة المخزون</h1>
          <p className="text-[11px] text-muted-foreground">تتبع الكميات وتنبيهات النفاد</p>
        </div>

        {/* Stats and Warnings */}
        <InventoryStatsCards
          totalValue={totalValue}
          availableCount={items.filter((i) => i.status === "متوفر").length}
          lowStockCount={lowStock}
          outOfStockCount={outOfStock}
        />

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-2">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="بحث بالاسم أو SKU..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pr-8 h-8 text-xs"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-36 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="الكل">جميع الحالات</SelectItem>
                  <SelectItem value="متوفر">متوفر</SelectItem>
                  <SelectItem value="مخزون منخفض">مخزون منخفض</SelectItem>
                  <SelectItem value="نفد المخزون">نفد المخزون</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Inventory DataGrid */}
        <Card>
          <CardContent className="p-0">
            <InventoryGrid
              items={pagination.paginatedItems}
              onView={setSelectedItem}
              onAdjust={handleOpenAdjust}
            />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        {/* Dialogs */}
        <InventoryDetailDialog
          selectedItem={selectedItem}
          onClose={() => setSelectedItem(null)}
        />

        <InventoryAdjustDialog
          adjustDialog={adjustDialog}
          onClose={() => setAdjustDialog(null)}
          adjustType={adjustType}
          setAdjustType={setAdjustType}
          adjustQty={adjustQty}
          setAdjustQty={setAdjustQty}
          adjustNote={adjustNote}
          setAdjustNote={setAdjustNote}
          onAdjust={handleAdjust}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminInventory;
