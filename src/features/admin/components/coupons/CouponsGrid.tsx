import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tag, Copy, Edit, Trash2 } from "lucide-react";
import AdminDataGrid, { GridColumn } from "../AdminDataGrid";

interface CouponsGridProps {
  coupons: any[];
  onCopyCode: (code: string) => void;
  onEdit: (coupon: any) => void;
  onDelete: (coupon: any) => void;
  onToggleActive: (coupon: any) => void;
}

export const CouponsGrid = ({
  coupons,
  onCopyCode,
  onEdit,
  onDelete,
  onToggleActive,
}: CouponsGridProps) => {
  const columns: GridColumn<any>[] = [
    {
      key: "code",
      header: "الكوبون",
      sortable: true,
      width: "min-w-[160px]",
      cell: (coupon: any) => (
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Tag className="h-3.5 w-3.5 text-primary" />
          </div>
          <div>
            <p className="text-[11px] font-mono font-bold text-foreground" dir="ltr">
              {coupon.code}
            </p>
            <p className="text-[9px] text-muted-foreground">
              حتى {coupon.expires_at?.split("T")[0]}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "discount_value",
      header: "الخصم",
      sortable: true,
      align: "center" as const,
      width: "min-w-[90px]",
      cell: (coupon: any) => (
        <div>
          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
            {Number.isFinite(Number(coupon.discount_value))
              ? coupon.discount_type === "percentage"
                ? `${Number(coupon.discount_value)}%`
                : `${Number(coupon.discount_value)} ر.س`
              : "—"}
          </span>
          {Number(coupon.min_order) > 0 && (
            <p className="text-[9px] text-muted-foreground">فوق {coupon.min_order}</p>
          )}
        </div>
      ),
    },
    {
      key: "used_count",
      header: "الاستخدام",
      sortable: true,
      align: "center" as const,
      width: "min-w-[80px]",
      cell: (coupon: any) => (
        <span className="text-[11px] font-semibold tabular-nums text-foreground">
          {coupon.used_count}
          <span className="text-muted-foreground font-normal">
            /{coupon.max_uses || "∞"}
          </span>
        </span>
      ),
    },
    {
      key: "active",
      header: "الحالة",
      align: "center" as const,
      width: "min-w-[80px]",
      cell: (coupon: any) => (
        <Badge
          variant={coupon.active ? "default" : "secondary"}
          className={`text-[9px] h-5 cursor-pointer ${
            coupon.active
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-300/40"
              : ""
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleActive(coupon);
          }}
        >
          {coupon.active ? "✓ نشط" : "⚪ معطل"}
        </Badge>
      ),
    },
    {
      key: "_actions",
      header: "إجراء",
      align: "center" as const,
      width: "w-24",
      cell: (coupon: any) => (
        <div className="flex gap-0.5 justify-center">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:text-primary"
            title="نسخ"
            onClick={(e) => {
              e.stopPropagation();
              onCopyCode(coupon.code);
            }}
          >
            <Copy className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:text-primary"
            title="تعديل"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(coupon);
            }}
          >
            <Edit className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:text-destructive"
            title="حذف"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(coupon);
            }}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdminDataGrid
      columns={columns}
      data={coupons}
      rowKey={(c: any) => c.id}
      emptyMessage="لا توجد كوبونات"
      emptyDescription="أنشئ كوبون خصم جديد"
    />
  );
};

export default CouponsGrid;
