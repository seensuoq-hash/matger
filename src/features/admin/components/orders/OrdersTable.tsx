import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { Order, OrderStatus, paymentStatusColor } from "./OrderTypes";
import AdminDataGrid, { GridColumn } from "../AdminDataGrid";

const statusColorMap: Record<OrderStatus, string> = {
  "جديد": "bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-300/30",
  "قيد المعالجة": "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-300/30",
  "قيد الشحن": "bg-purple-500/15 text-purple-600 dark:text-purple-400 border border-purple-300/30",
  "مكتمل": "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-300/30",
  "ملغي": "bg-red-500/15 text-red-600 dark:text-red-400 border border-red-300/30",
};

interface Props {
  orders: Order[];
  onViewOrder: (order: Order) => void;
  loading?: boolean;
}

const columns: GridColumn<Order>[] = [
  {
    key: "id",
    header: "رقم الطلب",
    sortable: true,
    width: "min-w-[110px]",
    cell: (order) => (
      <div>
        <span className="font-mono font-semibold text-primary text-[11px]">{order.id}</span>
        <p className="text-[10px] text-muted-foreground mt-0.5">{order.date}</p>
      </div>
    ),
  },
  {
    key: "customer",
    header: "العميل",
    sortable: true,
    width: "min-w-[140px]",
    cell: (order) => (
      <div>
        <p className="font-medium text-foreground text-[11px]">{order.customer}</p>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          {order.customerType} • {order.city}
        </p>
      </div>
    ),
  },
  {
    key: "paymentMethod",
    header: "الدفع",
    width: "min-w-[120px]",
    cell: (order) => (
      <div className="flex flex-col gap-1">
        <p className="text-[11px] text-foreground">{order.paymentMethod}</p>
        {order.exchange && (
          <p className="text-[10px] text-muted-foreground">{order.exchange}</p>
        )}
        <span
          className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium w-fit ${paymentStatusColor[order.paymentStatus]}`}
        >
          {order.paymentStatus}
        </span>
      </div>
    ),
  },
  {
    key: "total",
    header: "المبلغ",
    sortable: true,
    align: "left",
    width: "min-w-[90px]",
    cell: (order) => (
      <span className="font-bold text-[11px] text-emerald-600 dark:text-emerald-400 tabular-nums">
        {order.total.toLocaleString("ar-SA")} ر.س
      </span>
    ),
  },
  {
    key: "status",
    header: "الحالة",
    width: "min-w-[100px]",
    align: "center",
    cell: (order) => (
      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusColorMap[order.status]}`}>
        {order.status}
      </span>
    ),
  },
  {
    key: "_actions",
    header: "",
    width: "w-10",
    align: "center",
    cell: (order, _, onViewOrder?: (o: Order) => void) => (
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 text-muted-foreground hover:text-primary"
        title="عرض التفاصيل"
      >
        <Eye className="h-3 w-3" />
      </Button>
    ),
  },
];

const OrdersTable = ({ orders, onViewOrder, loading }: Props) => {
  const cols: GridColumn<Order>[] = [
    ...columns.slice(0, 5),
    {
      key: "_actions",
      header: "",
      width: "w-10",
      align: "center",
      cell: (order) => (
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-primary"
          title="عرض التفاصيل"
          onClick={(e) => { e.stopPropagation(); onViewOrder(order); }}
        >
          <Eye className="h-3 w-3" />
        </Button>
      ),
    },
  ];

  const mobileCard = (order: Order) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono font-bold text-primary text-xs">{order.id}</span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusColorMap[order.status]}`}>
          {order.status}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-bold text-foreground truncate">{order.customer}</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">{order.customerType} • {order.city}</p>
        </div>
        <span className="font-bold text-sm text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
          {order.total.toLocaleString("ar-SA")} ر.س
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/50">
        <div className="text-[10px] text-muted-foreground">
          {order.date} • {order.paymentMethod}
          <span className={`mr-1.5 px-1.5 py-0.5 rounded-full font-medium ${paymentStatusColor[order.paymentStatus]}`}>
            {order.paymentStatus}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-primary shrink-0"
          title="عرض التفاصيل"
          onClick={(e) => { e.stopPropagation(); onViewOrder(order); }}
        >
          <Eye className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  return (
    <AdminDataGrid<Order>
      columns={cols}
      data={orders}
      rowKey={(o) => o.id}
      onRowClick={onViewOrder}
      mobileCard={mobileCard}
      emptyMessage="لا توجد طلبات مطابقة"
      emptyDescription="جرب تغيير البحث أو الفلتر"
      loading={loading}
    />
  );
};

export default OrdersTable;
