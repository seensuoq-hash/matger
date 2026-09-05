import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Eye, ArrowUpDown } from "lucide-react";
import AdminDataGrid, { GridColumn } from "../AdminDataGrid";

type StockStatus = "متوفر" | "مخزون منخفض" | "نفد المخزون";

const statusConfig: Record<StockStatus, string> = {
  "متوفر": "bg-primary/10 text-primary",
  "مخزون منخفض": "bg-warning/10 text-warning",
  "نفد المخزون": "bg-destructive/10 text-destructive",
};

interface InventoryGridProps {
  items: any[];
  onView: (item: any) => void;
  onAdjust: (item: any) => void;
}

export const InventoryGrid = ({ items, onView, onAdjust }: InventoryGridProps) => {
  const columns: GridColumn<any>[] = [
    {
      key: "name",
      header: "المنتج",
      sortable: true,
      width: "min-w-[160px]",
      cell: (item: any) => (
        <div>
          <p className="text-[11px] font-semibold text-foreground truncate max-w-[160px]">
            {item.name}
          </p>
          <p className="text-[10px] text-muted-foreground font-mono">{item.sku}</p>
        </div>
      ),
    },
    {
      key: "currentStock",
      header: "المخزون",
      sortable: true,
      width: "min-w-[120px]",
      cell: (item: any) => (
        <div className="space-y-1">
          <p className="text-[11px] font-bold text-foreground tabular-nums">
            {item.currentStock}
            <span className="text-[10px] text-muted-foreground font-normal">
              /{item.maxStock}
            </span>
          </p>
          <Progress
            value={Math.min((item.currentStock / item.maxStock) * 100, 100)}
            className="h-1 w-16"
          />
        </div>
      ),
    },
    {
      key: "category",
      header: "الفئة",
      sortable: true,
      width: "min-w-[90px]",
      cell: (item: any) => (
        <span className="text-[10px] text-muted-foreground">{item.category}</span>
      ),
    },
    {
      key: "status",
      header: "الحالة",
      align: "center",
      width: "min-w-[100px]",
      cell: (item: any) => (
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
            statusConfig[item.status as StockStatus]
          }`}
        >
          {item.status}
        </span>
      ),
    },
    {
      key: "_actions",
      header: "إجراء",
      align: "center",
      width: "w-20",
      cell: (item: any) => (
        <div className="flex gap-0.5 justify-center">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:text-primary"
            onClick={(e) => {
              e.stopPropagation();
              onView(item);
            }}
          >
            <Eye className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:text-primary"
            onClick={(e) => {
              e.stopPropagation();
              onAdjust(item);
            }}
          >
            <ArrowUpDown className="h-3 w-3" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdminDataGrid
      columns={columns}
      data={items}
      rowKey={(item: any) => item.id}
      emptyMessage="لا توجد منتجات مطابقة"
      emptyDescription="جرب تغيير البحث أو الفلتر"
    />
  );
};

export default InventoryGrid;
