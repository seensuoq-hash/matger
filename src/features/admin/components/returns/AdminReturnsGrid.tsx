import AdminDataGrid, { GridColumn } from "../AdminDataGrid";
import { Button } from "@/components/ui/button";
import { Eye, CheckCircle, XCircle, Clock } from "lucide-react";

const statusConfig: Record<string, { icon: any; color: string }> = {
  "جديد": { icon: Clock, color: "bg-warning/10 text-warning" },
  "مقبول": { icon: CheckCircle, color: "bg-primary/10 text-primary" },
  "مرفوض": { icon: XCircle, color: "bg-destructive/10 text-destructive" },
};

interface AdminReturnsGridProps {
  data: any[];
  onSelect: (ret: any) => void;
}

export const AdminReturnsGrid = ({ data, onSelect }: AdminReturnsGridProps) => {
  const columns: GridColumn<any>[] = [
    {
      key: "id",
      header: "رقم الطلب",
      width: "min-w-[110px]",
      cell: (ret: any) => (
        <span className="text-[10px] font-mono font-semibold text-primary">{ret.id}</span>
      ),
    },
    {
      key: "product",
      header: "المنتج",
      sortable: true,
      width: "min-w-[140px]",
      cell: (ret: any) => (
        <div>
          <p className="text-[11px] font-medium text-foreground truncate max-w-[140px]">{ret.product}</p>
          <p className="text-[10px] text-muted-foreground">{ret.reason}</p>
        </div>
      ),
    },
    {
      key: "date",
      header: "التاريخ",
      width: "min-w-[90px]",
      cell: (ret: any) => (
        <span className="text-[10px] text-muted-foreground tabular-nums">{ret.date}</span>
      ),
    },
    {
      key: "status",
      header: "الحالة",
      align: "center",
      width: "min-w-[90px]",
      cell: (ret: any) => {
        const cfg = statusConfig[ret.status] || statusConfig["جديد"];
        return (
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${cfg.color}`}>
            {ret.status}
          </span>
        );
      },
    },
    {
      key: "_actions",
      header: "عرض",
      align: "center",
      width: "w-12",
      cell: (ret: any) => (
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 hover:text-primary"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(ret);
          }}
        >
          <Eye className="h-3 w-3" />
        </Button>
      ),
    },
  ];

  return (
    <AdminDataGrid
      columns={columns}
      data={data}
      rowKey={(r: any) => r.id}
      onRowClick={onSelect}
      emptyMessage="لا توجد طلبات إرجاع"
      emptyDescription="جرب تغيير البحث أو الفلتر"
    />
  );
};

export default AdminReturnsGrid;
