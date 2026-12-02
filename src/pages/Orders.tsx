import { useState, useEffect, useMemo } from "react";
import { Package, Loader2, Table as TableIcon, LayoutGrid } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import ClientDataGrid from "@/components/ui/ClientDataGrid";
import { toast } from "sonner";

import { orderTabs, OrderRow } from "@/features/orders/types";
import { CustomerOrderCard } from "@/features/orders/components/CustomerOrderCard";
import { getOrderColumns } from "@/features/orders/components/ordersGridColumns";
import { OrdersHeaderBar } from "@/features/orders/components/OrdersHeaderBar";

const Orders = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [dbOrders, setDbOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "cards">("grid");
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }
    let mounted = true;
    (async () => {
      try {
        const { data } = await supabase
          .from("orders")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (!mounted) return;
        setDbOrders(data ?? []);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [user]);

  const orders: OrderRow[] = useMemo(() => {
    return dbOrders.map((o) => ({
      id: o.id,
      orderNumber: o.order_number || o.id.slice(0, 8),
      status: o.status || "جديد",
      date: (o.created_at || "").split("T")[0],
      total: Number(o.total || 0),
      city: o.city || "صنعاء",
      paymentMethod: o.payment_method || "الدفع عند الاستلام",
    }));
  }, [dbOrders]);

  const filteredOrders = useMemo(() => {
    return activeTab === 0
      ? orders
      : orders.filter((o) => o.status === orderTabs[activeTab]);
  }, [orders, activeTab]);

  const copyOrderNumber = (num: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(num);
    toast.success(`تم نسخ رقم الطلب #${num}`);
  };

  const gridColumns = useMemo(
    () => getOrderColumns({ navigate, onCopyOrderNumber: copyOrderNumber }),
    [navigate]
  );

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <OrdersHeaderBar
        ordersCount={orders.length}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        navigate={navigate}
      />

      <div className="px-4 md:px-0 space-y-6 pb-10" dir="rtl">
        {/* Filter Tabs & Mobile View Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {orderTabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`shrink-0 text-xs font-bold px-4 py-2 rounded-xl transition-all ${
                  activeTab === i
                    ? "bg-primary text-primary-foreground shadow-sm promo-tab-active"
                    : "bg-card text-muted-foreground border border-border hover:text-foreground"
                }`}
              >
                {tab}
                {i === 0 && (
                  <span className="mr-1.5 text-[10px] opacity-80">
                    ({orders.length})
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="md:hidden flex items-center justify-end gap-1 bg-muted p-1 rounded-xl border border-border w-fit self-end">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                viewMode === "grid"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              <TableIcon className="w-3.5 h-3.5 text-primary" />
              <span>جدول</span>
            </button>
            <button
              onClick={() => setViewMode("cards")}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                viewMode === "cards"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>بطاقات</span>
            </button>
          </div>
        </div>

        {/* View Rendering */}
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-2xl text-center">
            <Package className="w-14 h-14 text-muted-foreground/30 mb-3" />
            <h3 className="text-base font-bold text-foreground mb-1">
              لا توجد طلبات في هذا القسم
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              عند قيامك بطلب أي قطعة ستظهر تفاصيلها وحالتها هنا مباشرة
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-primary text-primary-foreground text-xs font-bold px-6 py-2.5 rounded-xl hover:bg-primary/90 transition-all promo-cta"
            >
              تصفح المتجر
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="animate-fade-in">
            <ClientDataGrid<OrderRow>
              columns={gridColumns}
              data={filteredOrders}
              rowKey={(r) => r.id}
              title="جدول تفاصيل شحنات العميل"
              subtitle="انقر على أي صف للانتقال لتفاصيل تتبع الشحنة، أو استخدم مفاتيح الأسهم"
              searchable={true}
              searchPlaceholder="بحث برقم الطلب، المدينة، أو الحالة..."
              enableExport={true}
              exportFileName="سجل_طلبات_العميل"
              onRowClick={(row) =>
                navigate(`/order-tracking/${row.orderNumber || row.id}`)
              }
            />
          </div>
        ) : (
          <div className="space-y-4 animate-fade-in">
            {filteredOrders.map((order) => (
              <CustomerOrderCard
                key={order.id}
                order={order}
                onTrack={(trackId) => navigate(`/order-tracking/${trackId}`)}
              />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Orders;
