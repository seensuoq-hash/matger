import React, { useMemo } from "react";
import { MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ClientDataGrid, { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { Badge } from "@/components/ui/badge";

interface QuoteHistoryTableProps {
  quotes: any[];
  loading: boolean;
}

export const QuoteHistoryTable: React.FC<QuoteHistoryTableProps> = ({ quotes, loading }) => {
  const navigate = useNavigate();

  const quoteColumns: ClientGridColumn<any>[] = useMemo(
    () => [
      {
        key: "index",
        header: "#",
        width: "w-12",
        align: "center",
        cell: (_, i) => (
          <span className="font-mono text-[11px] text-muted-foreground">{i + 1}</span>
        ),
      },
      {
        key: "part_name",
        header: "اسم القطعة المطلوبة",
        sortable: true,
        cell: (row) => (
          <div>
            <p className="font-bold text-foreground text-xs">{row.part_name}</p>
            {row.oem && (
              <p className="text-[10px] font-mono text-muted-foreground mt-0.5">OEM: {row.oem}</p>
            )}
          </div>
        ),
      },
      {
        key: "vehicle",
        header: "المركبة",
        width: "w-36",
        cell: (row) => (
          <span className="text-xs text-foreground">
            {[row.vehicle_make, row.vehicle_model, row.vehicle_year].filter(Boolean).join(" - ") ||
              "—"}
          </span>
        ),
      },
      {
        key: "qty",
        header: "الكمية",
        width: "w-20",
        align: "center",
        cell: (row) => (
          <span className="font-mono font-bold px-2 py-0.5 rounded bg-muted text-xs">
            {row.qty || 1}
          </span>
        ),
      },
      {
        key: "status",
        header: "حالة الطلب",
        width: "w-32",
        align: "center",
        sortable: true,
        cell: (row) => {
          const s = row.status || "قيد المراجعة";
          const color =
            s === "تم التسعير" || s === "مكتمل"
              ? "bg-emerald-500/10 text-emerald-600 border-emerald-200"
              : s === "ملغي" || s === "مرفوض"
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
        key: "quoted_price",
        header: "السعر المقترح",
        width: "w-32",
        align: "right",
        cell: (row) =>
          row.quoted_price ? (
            <span className="font-mono font-black text-primary text-xs">
              SAR {Number(row.quoted_price).toFixed(2)}
            </span>
          ) : (
            <span className="text-[11px] text-muted-foreground italic">قيد التسعير...</span>
          ),
      },
      {
        key: "created_at",
        header: "تاريخ الطلب",
        width: "w-28",
        sortable: true,
        cell: (row) => (
          <span className="font-mono text-[11px] text-muted-foreground">
            {new Date(row.created_at).toLocaleDateString("ar-YE")}
          </span>
        ),
      },
      {
        key: "actions",
        header: "محادثة",
        width: "w-24",
        align: "center",
        cell: () => (
          <button
            onClick={() => navigate("/chat")}
            className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            title="متابعة عبر المحادثة"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </button>
        ),
      },
    ],
    [navigate]
  );

  return (
    <div className="px-4 md:px-0 mb-10 animate-fade-in" dir="rtl">
      <ClientDataGrid
        columns={quoteColumns}
        data={quotes}
        rowKey={(r) => r.id}
        title="سجل عروض الأسعار المقدمة"
        subtitle="جدول إكسل تفاعلي يعرض مواصفات القطع المطلوبة وحالة الأسعار المقترحة من الإدارة"
        searchable={true}
        searchPlaceholder="بحث باسم القطعة أو المركبة أو كود OEM..."
        enableExport={true}
        exportFileName="عروض_اسعار_العميل"
        loading={loadingQuotes}
        emptyMessage="لا توجد طلبات تسعير سابقة"
        emptyDescription="يمكنك إرسال طلب تسعير لقطع نادرة بالضغط على زر طلب جديد"
      />
    </div>
  );
};

export default QuoteHistoryTable;
