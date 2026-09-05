import { Copy, ExternalLink } from "lucide-react";
import { NavigateFunction } from "react-router-dom";
import { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { OrderRow, orderStatusConfig } from "../types";

interface GetOrderColumnsOptions {
  navigate: NavigateFunction;
  onCopyOrderNumber: (num: string, e: React.MouseEvent) => void;
}

export const getOrderColumns = ({
  navigate,
  onCopyOrderNumber,
}: GetOrderColumnsOptions): ClientGridColumn<OrderRow>[] => [
  {
    key: "orderNumber",
    header: "# رقم الطلب",
    width: "w-40",
    sortable: true,
    exportValue: (row) => row.orderNumber,
    cell: (row) => (
      <div className="flex items-center gap-2">
        <span className="font-mono font-bold text-primary hover:underline cursor-pointer">
          #{row.orderNumber}
        </span>
        <button
          onClick={(e) => onCopyOrderNumber(row.orderNumber, e)}
          className="opacity-50 hover:opacity-100 p-1 text-muted-foreground hover:text-foreground transition-opacity"
          title="نسخ رقم الطلب"
        >
          <Copy className="w-3 h-3" />
        </button>
      </div>
    ),
  },
  {
    key: "date",
    header: "تاريخ الطلب",
    width: "w-32",
    sortable: true,
    exportValue: (row) => row.date,
    cell: (row) => (
      <span className="font-mono text-xs text-muted-foreground">
        {row.date}
      </span>
    ),
  },
  {
    key: "city",
    header: "مدينة التوصيل",
    width: "w-32",
    sortable: true,
    exportValue: (row) => row.city,
    cell: (row) => (
      <span className="font-medium text-foreground">{row.city}</span>
    ),
  },
  {
    key: "paymentMethod",
    header: "طريقة الدفع",
    width: "w-40",
    exportValue: (row) => row.paymentMethod,
    cell: (row) => (
      <span className="text-xs text-muted-foreground">
        {row.paymentMethod}
      </span>
    ),
  },
  {
    key: "total",
    header: "الإجمالي (SAR)",
    width: "w-36",
    align: "right",
    sortable: true,
    exportValue: (row) => row.total,
    cell: (row) => (
      <span className="font-black font-mono text-primary text-sm">
        {row.total.toFixed(2)} ر.س
      </span>
    ),
  },
  {
    key: "status",
    header: "حالة الشحنة",
    width: "w-36",
    align: "center",
    sortable: true,
    exportValue: (row) => row.status,
    cell: (row) => {
      const config = orderStatusConfig[row.status] || orderStatusConfig["جديد"];
      const StatusIcon = config.icon;
      return (
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${config.color}`}
        >
          <StatusIcon className="w-3 h-3" />
          {row.status}
        </span>
      );
    },
  },
  {
    key: "actions",
    header: "الإجراء",
    width: "w-32",
    align: "center",
    cell: (row) => (
      <button
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/order-tracking/${row.orderNumber || row.id}`);
        }}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground font-bold text-xs transition-colors"
      >
        <span>تتبع</span>
        <ExternalLink className="w-3 h-3" />
      </button>
    ),
  },
];
