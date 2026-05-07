import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, Clock, Truck, CreditCard, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useOrders } from "@/hooks/useSupabaseQuery";
import { useUpdateMutation } from "@/hooks/useSupabaseQuery";
import { logActivity } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Order, OrderStatus, statuses, statusConfig, paymentStatusColor, exportOrdersCSV } from "../components/orders/OrderTypes";
import OrderDetailDialog from "../components/orders/OrderDetailDialog";
import OrdersTable from "../components/orders/OrdersTable";

const AdminOrders = () => {
  const queryClient = useQueryClient();
  const { data: dbOrders, isLoading } = useOrders();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<OrderStatus | "">("");
  const [orderNote, setOrderNote] = useState("");

  // Map DB orders to Order type
  const orders: Order[] = (dbOrders || []).map((o) => ({
    id: o.order_number,
    customer: o.customer_name,
    customerType: o.customer_type,
    phone: o.phone,
    items: [],
    total: Number(o.total),
    status: o.status as OrderStatus,
    paymentMethod: o.payment_method as any,
    paymentStatus: o.payment_status as any,
    exchange: o.exchange_name || undefined,
    date: o.created_at.split("T")[0],
    city: o.city,
    address: o.address,
    deliveryFee: Number(o.delivery_fee),
    notes: o.notes || undefined,
    timeline: [],
    _dbId: o.id,
  }));

  const debouncedSearch = useDebounce(search, 300);
  const filtered = orders.filter((o) => {
    const matchSearch = o.id.includes(debouncedSearch) || o.customer.includes(debouncedSearch);
    const matchStatus = statusFilter === "الكل" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });
  const statusCounts = statuses.reduce((acc, s) => ({ ...acc, [s]: orders.filter(o => o.status === s).length }), {} as Record<string, number>);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    const dbId = (order as any)._dbId;
    const { error } = await supabase.from("orders").update({ status }).eq("id", dbId);
    if (error) { toast.error("حدث خطأ"); return; }
    // Add timeline entry
    await supabase.from("order_timeline").insert({ order_id: dbId, status, note: orderNote || undefined });
    await logActivity("تحديث حالة طلب", "الطلبات", `تم تحديث ${orderId} إلى "${status}"`);
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    toast.success(`تم تحديث حالة الطلب ${orderId} إلى "${status}"`);
    setOrderNote("");
    setSelectedOrder(null);
  };

  const handlePaymentAction = async (orderId: string, action: "مؤكد" | "مرفوض") => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    const dbId = (order as any)._dbId;
    const { error } = await supabase.from("orders").update({ payment_status: action }).eq("id", dbId);
    if (error) { toast.error("حدث خطأ"); return; }
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    toast.success(action === "مؤكد" ? `تم تأكيد دفع الطلب ${orderId}` : `تم رفض دفع الطلب ${orderId}`);
  };

  const openOrderDetail = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setOrderNote("");
  };

  const handleExport = () => {
    exportOrdersCSV(orders);
  };

  if (isLoading) {
    return <AdminLayout><div className="flex items-center justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div></AdminLayout>;
  }

  return (
    <AdminLayout>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">إدارة الطلبات</h1>
            <p className="text-[11px] text-muted-foreground">{orders.length} طلب</p>
          </div>
          <Button size="sm" variant="outline" className="gap-1 text-[11px] h-7" onClick={handleExport}>
            <FileText className="h-3 w-3" /> تصدير CSV
          </Button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <Card><CardContent className="p-2.5 text-center"><ShoppingCart className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-sm font-bold text-foreground">{orders.length}</p><p className="text-[9px] text-muted-foreground">الطلبات</p></CardContent></Card>
          <Card><CardContent className="p-2.5 text-center"><Clock className="h-4 w-4 text-warning mx-auto mb-0.5" /><p className="text-sm font-bold text-foreground">{(statusCounts["جديد"] || 0) + (statusCounts["قيد المعالجة"] || 0)}</p><p className="text-[9px] text-muted-foreground">معلقة</p></CardContent></Card>
          <Card><CardContent className="p-2.5 text-center"><Truck className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-sm font-bold text-foreground">{statusCounts["قيد الشحن"] || 0}</p><p className="text-[9px] text-muted-foreground">شحن</p></CardContent></Card>
          <Card><CardContent className="p-2.5 text-center"><CreditCard className="h-4 w-4 text-warning mx-auto mb-0.5" /><p className="text-sm font-bold text-foreground">{orders.filter(o => o.paymentStatus === "بانتظار التأكيد").length}</p><p className="text-[9px] text-muted-foreground">دفع معلق</p></CardContent></Card>
        </div>

        <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
          <Button variant={statusFilter === "الكل" ? "default" : "outline"} size="sm" className="text-[10px] shrink-0 h-7 px-2.5" onClick={() => setStatusFilter("الكل")}>الكل ({orders.length})</Button>
          {statuses.map((s) => (
            <Button key={s} variant={statusFilter === s ? "default" : "outline"} size="sm" className="text-[10px] shrink-0 h-7 px-2.5" onClick={() => setStatusFilter(s)}>{s} ({statusCounts[s] || 0})</Button>
          ))}
        </div>

        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="بحث برقم الطلب أو العميل..." value={search} onChange={(e) => setSearch(e.target.value)} className="pr-9 h-8 text-xs" />
        </div>

        <Card>
          <CardContent className="p-0">
            <OrdersTable orders={pagination.paginatedItems} onViewOrder={openOrderDetail} />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        <OrderDetailDialog
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          newStatus={newStatus}
          setNewStatus={setNewStatus}
          orderNote={orderNote}
          setOrderNote={setOrderNote}
          onStatusChange={handleStatusChange}
          onPaymentAction={handlePaymentAction}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminOrders;
