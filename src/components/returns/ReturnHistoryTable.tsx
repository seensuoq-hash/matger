import React, { useMemo } from "react";
import ClientDataGrid, { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { Badge } from "@/components/ui/badge";

interface ReturnHistoryTableProps {
  returns: any[];
  loading: boolean;
}

export const ReturnHistoryTable: React.FC<ReturnHistoryTableProps> = ({ returns, loading }) => {
  const returnColumns: ClientGridColumn<any>[] = useMemo(
    () => [
      {
        key: "return_number",
        header: "# رقم الإرجاع",
        width: "w-36",
        sortable: true,
        cell: (row) => (
          <span className="font-mono font-bold text-primary">{row.return_number}</span>
        ),
      },
      {
        key: "product_name",
        header: "اسم القطعة / المنتج",
        sortable: true,
        cell: (row) => (
          <span className="font-bold text-foreground text-xs">{row.product_name}</span>
        ),
      },
      {
        key: "reason",
        header: "سبب الإرجاع",
        width: "w-40",
        cell: (row) => <span className="text-xs text-muted-foreground">{row.reason}</span>,
      },
      {
        key: "status",
        header: "حالة الطلب",
        width: "w-32",
        align: "center",
        sortable: true,
        cell: (row) => {
          const s = row.status || "جديد";
          const color =
            s === "مقبول" || s === "مكتمل"
              ? "bg-emerald-500/10 text-emerald-600 border-emerald-200"
              : s === "مرفوض"
              ? "bg-rose-500/10 text-rose-600 border-rose-200"
              : "bg-amber-500/10 text-amber-600 border-amber-200";
          return (
            <Badge variant="outline" className={`text-[10px] font-bold ${color}`}>
              {s}
            </Badge>
          );
        },
      },
      {
        key: "created_at",
        header: "تاريخ الطلب",
        width: "w-32",
        sortable: true,
        cell: (row) => (
          <span className="font-mono text-[11px] text-muted-foreground">
            {new Date(row.created_at).toLocaleDateString("ar-YE")}
          </span>
        ),
      },
    ],
    []
  );

  return (
    <div className="px-4 md:px-0 mb-10 animate-fade-in" dir="rtl">
      <ClientDataGrid
        columns={returnColumns}
        data={returns}
        rowKey={(r) => r.id}
        title="سجل طلبات الإرجاع والاستبدال"
        subtitle="جدول إكسل تفاعلي يتيح لك مراجعة وتتبع جميع طلبات الإرجاع وتصديرها"
        searchable={true}
        searchPlaceholder="بحث برقم الإرجاع، اسم القطعة، أو السبب..."
        enableExport={true}
        exportFileName="سجل_مرتجعات_العميل"
        loading={loading}
        emptyMessage="لا توجد طلبات إرجاع سابقة"
        emptyDescription="ستظهر أي طلبات إرجاع أو استبدال تقوم بتقديمها هنا مباشرة"
      />
    </div>
  );
};

export default ReturnHistoryTable;
