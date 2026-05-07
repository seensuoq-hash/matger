import { useState } from "react";
import { ArrowRight, Filter, Truck, RotateCcw, Eye, Package, CheckCircle2, XCircle, Clock, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useOrders } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";

const tabs = ["الكل", "جديد", "قيد الشحن", "مكتمل", "ملغي"];

const statusConfig: Record<string, { color: string; icon: typeof Clock; progressStep: number }> = {
  "جديد": { color: "text-warning bg-warning/10 border-warning/20", icon: Clock, progressStep: 0 },
  "قيد المعالجة": { color: "text-warning bg-warning/10 border-warning/20", icon: Clock, progressStep: 0 },
  "قيد الشحن": { color: "text-primary bg-primary/10 border-primary/20", icon: Truck, progressStep: 1 },
  "مكتمل": { color: "text-success bg-success/10 border-success/20", icon: CheckCircle2, progressStep: 2 },
  "ملغي": { color: "text-destructive bg-destructive/10 border-destructive/20", icon: XCircle, progressStep: -1 },
};

const progressSteps = ["جديد", "قيد الشحن", "مكتمل"];

const Orders = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Use a custom query for user's orders only
  const { data: dbOrders, isLoading } = useOrders();

  const orders = (dbOrders || [])
    .filter(o => o.user_id === user?.id)
    .map(o => ({
      id: o.order_number,
      status: o.status,
      date: o.created_at.split("T")[0],
      total: Number(o.total),
      city: o.city,
      paymentMethod: o.payment_method,
    }));

  const filteredOrders = activeTab === 0
    ? orders
    : orders.filter((o) => o.status === tabs[activeTab]);

  if (isLoading) {
    return <AppLayout><div className="flex items-center justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div></AppLayout>;
  }

  return (
    <AppLayout>
      <header className="bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
        <h1 className="text-base font-bold">طلباتي</h1>
        <span className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full">{orders.length}</span>
      </header>

      <div className="flex gap-1 px-4 py-3 overflow-x-auto scrollbar-hide" dir="rtl">
        {tabs.map((tab, i) => (
          <button key={tab} onClick={() => setActiveTab(i)} className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${activeTab === i ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border"}`}>
            {tab}
            {i === 0 && <span className="mr-1 text-[10px] opacity-70">({orders.length})</span>}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-3 pb-4" dir="rtl">
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Package className="w-12 h-12 text-muted-foreground/30 mb-3" />
            <h3 className="text-base font-bold mb-1">لا توجد طلبات</h3>
            <p className="text-sm text-muted-foreground">لم يتم العثور على طلبات في هذا التصنيف</p>
          </div>
        ) : (
          filteredOrders.map((order, idx) => {
            const config = statusConfig[order.status] || statusConfig["جديد"];
            const StatusIcon = config.icon;

            return (
              <div key={order.id} className={`bg-card rounded-xl shadow-sm overflow-hidden animate-fade-in-up`}>
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{order.id}</span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${config.color}`}>
                      <StatusIcon className="w-3 h-3" />
                      {order.status}
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">{order.date}</span>
                </div>

                {order.status !== "ملغي" && (
                  <div className="px-4 py-3">
                    <div className="flex items-center gap-0.5">
                      {progressSteps.map((step, i) => (
                        <div key={step} className="flex items-center flex-1 last:flex-initial">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 ${i <= config.progressStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                            {i < config.progressStep ? "✓" : i + 1}
                          </div>
                          {i < progressSteps.length - 1 && <div className={`flex-1 h-0.5 mx-1 rounded-full ${i < config.progressStep ? "bg-primary" : "bg-muted"}`} />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="px-4 py-3 border-t border-border flex items-center justify-between">
                  <span className="text-sm font-bold">SAR {order.total.toFixed(2)}</span>
                  <div className="flex gap-2">
                    <span className="text-[10px] text-muted-foreground">{order.city} • {order.paymentMethod}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </AppLayout>
  );
};

export default Orders;
