import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye } from "lucide-react";
import AdminEmptyState from "../AdminEmptyState";
import { Order, OrderStatus, paymentStatusColor } from "./OrderTypes";

const statusColorMap: Record<OrderStatus, string> = {
  "جديد": "bg-accent text-accent-foreground",
  "قيد المعالجة": "bg-warning/10 text-warning",
  "قيد الشحن": "bg-primary/10 text-primary",
  "مكتمل": "bg-primary/10 text-primary",
  "ملغي": "bg-destructive/10 text-destructive",
};

interface Props {
  orders: Order[];
  onViewOrder: (order: Order) => void;
}

const OrdersTable = ({ orders, onViewOrder }: Props) => (
  <div className="overflow-x-auto">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-right text-[11px]">الطلب</TableHead>
          <TableHead className="text-right text-[11px]">العميل</TableHead>
          <TableHead className="text-right text-[11px] hidden sm:table-cell">الدفع</TableHead>
          <TableHead className="text-right text-[11px]">المبلغ</TableHead>
          <TableHead className="text-right text-[11px]">الحالة</TableHead>
          <TableHead className="text-right text-[11px] w-12"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.length === 0 ? (
          <TableRow><TableCell colSpan={6} className="p-0"><AdminEmptyState title="لا توجد طلبات مطابقة" description="جرب تغيير البحث أو الفلتر" /></TableCell></TableRow>
        ) : orders.map((order) => (
          <TableRow key={order.id} className="cursor-pointer hover:bg-muted/40" onClick={() => onViewOrder(order)}>
            <TableCell className="py-2">
              <span className="text-xs font-mono font-medium text-foreground">{order.id}</span>
              <p className="text-[10px] text-muted-foreground">{order.date}</p>
            </TableCell>
            <TableCell className="py-2">
              <p className="text-xs font-medium text-foreground">{order.customer}</p>
              <p className="text-[10px] text-muted-foreground">{order.customerType} • {order.city}</p>
            </TableCell>
            <TableCell className="hidden sm:table-cell py-2">
              <p className="text-[11px] text-foreground">{order.paymentMethod}</p>
              {order.exchange && <p className="text-[10px] text-muted-foreground">{order.exchange}</p>}
              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${paymentStatusColor[order.paymentStatus]}`}>{order.paymentStatus}</span>
            </TableCell>
            <TableCell className="text-xs font-semibold text-foreground py-2">{order.total.toLocaleString()} ر.س</TableCell>
            <TableCell className="py-2"><span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${statusColorMap[order.status]}`}>{order.status}</span></TableCell>
            <TableCell className="py-2"><Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e) => { e.stopPropagation(); onViewOrder(order); }}><Eye className="h-3 w-3" /></Button></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

export default OrdersTable;
