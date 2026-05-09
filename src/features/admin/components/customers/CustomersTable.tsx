import { Customer, statusColors } from "./CustomerTypes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye } from "lucide-react";
import AdminEmptyState from "../AdminEmptyState";

interface Props {
  customers: Customer[];
  onView: (customer: Customer) => void;
}

const CustomersTable = ({ customers, onView }: Props) => (
  <div className="overflow-x-auto">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="text-right text-[11px]">العميل</TableHead>
          <TableHead className="text-right hidden sm:table-cell text-[11px]">النوع</TableHead>
          <TableHead className="text-right text-[11px]">الطلبات</TableHead>
          <TableHead className="text-right hidden md:table-cell text-[11px]">الإنفاق</TableHead>
          <TableHead className="text-right text-[11px]">الحالة</TableHead>
          <TableHead className="text-right w-12 text-[11px]">عرض</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.length === 0 ? (
          <TableRow><TableCell colSpan={6} className="p-0"><AdminEmptyState title="لا يوجد عملاء مطابقون" description="جرب تغيير كلمات البحث أو الفلتر" /></TableCell></TableRow>
        ) : customers.map((customer) => (
          <TableRow key={customer.id} className="hover:bg-muted/40 cursor-pointer" onClick={() => onView(customer)}>
            <TableCell className="py-1.5"><p className="text-xs font-medium text-foreground">{customer.name}</p><p className="text-[10px] text-muted-foreground">{customer.phone} • {customer.city}</p></TableCell>
            <TableCell className="hidden sm:table-cell py-1.5"><Badge variant="outline" className="text-[9px] h-5">{customer.typeLabel}</Badge></TableCell>
            <TableCell className="text-xs text-foreground py-1.5">{customer.totalOrders}</TableCell>
            <TableCell className="hidden md:table-cell text-xs font-semibold text-foreground py-1.5">{customer.totalSpent.toLocaleString()} ر.س</TableCell>
            <TableCell className="py-1.5"><span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${statusColors[customer.status]}`}>{customer.status}</span></TableCell>
            <TableCell className="py-1.5"><Button variant="ghost" size="icon" className="h-6 w-6" title="عرض" onClick={(e) => { e.stopPropagation(); onView(customer); }}><Eye className="h-3 w-3" /></Button></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

export default CustomersTable;
