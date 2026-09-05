import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useOrders, logActivity } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { Order, OrderStatus, statuses, exportOrdersCSV } from "../components/orders/OrderTypes";
import OrderDetailDialog from "../components/orders/OrderDetailDialog";
import OrdersTable from "../components/orders/OrdersTable";
import AdminOrderStatsCards from "../components/orders/AdminOrderStatsCards";
import AdminOrderFilterBar from "../components/orders/AdminOrderFilterBar";

const AdminOrders = () => {
  const queryClient = useQueryClient();
  const { data: dbOrders, isLoading } = useOrders();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<OrderStatus | "">("");
  const [orderNote, setOrderNote] = useState("");

  const orders: Order[] = (dbOrders || []).map((o: any) => ({
    id: o.order_number,
    customer: o.customer_name,
    customerType: o.customer_type,
    phone: o.phone,
    items: (o.order_items || []).map((it: any) => ({
      name: it.product_name,
      sku: it.sku,
      qty: it.qty,
      price: Number(it.price),
    })),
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
    timeline: (o.order_timeline || []).map((tl: any) => ({
      status: tl.status,
      time: new Date(tl.created_at).toLocaleString("ar-YE", {
        timeZone: "Asia/Aden",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      note: tl.note || undefined,
    })),
    _dbId: o.id,
  }));

  const debouncedSearch = useDebounce(search, 300);
  const filtered = orders.filter((o) => {
    const matchSearch = o.id.includes(debouncedSearch) || o.customer.includes(debouncedSearch);
    const matchStatus = statusFilter === "الكل" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const pagination = usePagination(filtered, { pageSize: 8 });
  const statusCounts = statuses.reduce(
    (acc, s) => ({ ...acc, [s]: orders.filter((o) => o.status === s).length }),
    {} as Record<string, number>
  );

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    const dbId = (order as any)._dbId;
    try {
      const { error } = await supabase.from("orders").update({ status }).eq("id", dbId);
      if (error) throw error;

      await supabase.from("order_timeline").insert({
        order_id: dbId,
        status,
        note: orderNote || undefined,
      });

      await logActivity("تحديث حالة طلب", "الطلبات", `تم تحديث ${orderId} إلى "${status}"`);
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success(`تم تحديث حالة الطلب ${orderId} إلى "${status}"`);
      setOrderNote("");
      setSelectedOrder(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ";
      toast.error(message);
    }
  };

  const handlePaymentAction = async (orderId: string, action: "مؤكد" | "مرفوض") => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    const dbId = (order as any)._dbId;
    try {
      const { error } = await supabase.from("orders").update({ payment_status: action }).eq("id", dbId);
      if (error) throw error;

      if (order.id) {
        await supabase.from("notifications").insert({
          user_id: (dbOrders || []).find((o: any) => o.id === dbId)?.user_id,
          title: action === "مؤكد" ? "تم تأكيد الدفع" : "تم رفض الدفع",
          body:
            action === "مؤكد"
              ? `تم تأكيد دفع طلبكم رقم ${orderId}.`
              : `نعتذر، تعذر تأكيد دفع طلبكم رقم ${orderId}. يرجى التواصل معنا.`,
          type: "system",
          target: "user",
          link: `/orders`,
        });
      }
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      toast.success(action === "مؤكد" ? `تم تأكيد دفع الطلب ${orderId}` : `تم رفض دفع الطلب ${orderId}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ";
      toast.error(message);
    }
  };

  const openOrderDetail = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setOrderNote("");
  };

  const handleExport = () => {
    if (orders.length === 0) {
      toast.error("لا توجد طلبات للتصدير");
      return;
    }
    exportOrdersCSV(orders);
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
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

        {/* Stats */}
        <AdminOrderStatsCards
          totalOrders={orders.length}
          pendingCount={(statusCounts["جديد"] || 0) + (statusCounts["قيد المعالجة"] || 0)}
          shippingCount={statusCounts["قيد الشحن"] || 0}
          pendingPaymentCount={orders.filter((o) => o.paymentStatus === "بانتظار التأكيد").length}
        />

        {/* Status Filters */}
        <AdminOrderFilterBar
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          totalOrders={orders.length}
          statusCounts={statusCounts}
        />

        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="بحث برقم الطلب أو العميل..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pr-9 h-8 text-xs"
          />
        </div>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            <OrdersTable orders={pagination.paginatedItems} onViewOrder={openOrderDetail} />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        {/* Details Dialog */}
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