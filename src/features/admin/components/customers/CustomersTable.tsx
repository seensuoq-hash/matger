import { Customer, statusColors } from "./CustomerTypes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";
import AdminDataGrid, { GridColumn } from "../AdminDataGrid";

interface Props {
  customers: Customer[];
  onView: (customer: Customer) => void;
  loading?: boolean;
}

const CustomersTable = ({ customers, onView, loading }: Props) => {
  const columns: GridColumn<Customer>[] = [
    {
      key: "name",
      header: "العميل",
      sortable: true,
      width: "min-w-[180px]",
      cell: (customer) => (
        <div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <p className="text-[11px] font-semibold text-foreground">{customer.name}</p>
            {customer.systemRole === "admin" && (
              <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-300/40 text-[9px] gap-0.5 font-bold px-1.5 py-0 h-4">
                👑 مدير
              </Badge>
            )}
            {customer.systemRole === "moderator" && (
              <Badge className="bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-300/40 text-[9px] gap-0.5 font-bold px-1.5 py-0 h-4">
                🛡️ مشرف
              </Badge>
            )}
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            {customer.phone} • {customer.city}
          </p>
        </div>
      ),
    },
    {
      key: "typeLabel",
      header: "النوع",
      sortable: true,
      width: "min-w-[90px]",
      align: "center",
      cell: (customer) => (
        <Badge variant="outline" className="text-[9px] h-5 font-normal border-primary/30 text-primary/80">
          {customer.typeLabel}
        </Badge>
      ),
    },
    {
      key: "totalOrders",
      header: "الطلبات",
      sortable: true,
      align: "center",
      width: "min-w-[70px]",
      cell: (customer) => (
        <span className="font-bold text-[11px] tabular-nums text-foreground">
          {customer.totalOrders}
        </span>
      ),
    },
    {
      key: "totalSpent",
      header: "الإنفاق الكلي",
      sortable: true,
      align: "left",
      width: "min-w-[110px]",
      cell: (customer) => (
        <span className="font-bold text-[11px] text-emerald-600 dark:text-emerald-400 tabular-nums">
          {customer.totalSpent.toLocaleString("ar-SA")} ر.س
        </span>
      ),
    },
    {
      key: "status",
      header: "الحالة",
      align: "center",
      width: "min-w-[80px]",
      cell: (customer) => (
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusColors[customer.status]}`}
        >
          {customer.status}
        </span>
      ),
    },
    {
      key: "_actions",
      header: "عرض",
      align: "center",
      width: "w-10",
      cell: (customer) => (
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-primary hover:bg-primary/10"
          title="عرض التفاصيل"
          onClick={(e) => { e.stopPropagation(); onView(customer); }}
        >
          <Eye className="h-3 w-3" />
        </Button>
      ),
    },
  ];

  return (
    <AdminDataGrid<Customer>
      columns={columns}
      data={customers}
      rowKey={(c) => c.id}
      onRowClick={onView}
      emptyMessage="لا يوجد عملاء مطابقون"
      emptyDescription="جرب تغيير كلمات البحث أو الفلتر"
      loading={loading}
    />
  );
};

export default CustomersTable;
