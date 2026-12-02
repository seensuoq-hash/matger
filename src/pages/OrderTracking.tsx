import React, { useEffect, useState } from "react";
import { Truck, Search, Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useOrders } from "@/hooks/useSupabaseQuery";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { OrderTimelineCard } from "@/features/orders/components/OrderTimelineCard";
import { OrderDetailsCard } from "@/features/orders/components/OrderDetailsCard";
import { RecentOrdersTrackingGrid } from "@/features/orders/components/RecentOrdersTrackingGrid";

const OrderTracking: React.FC = () => {
  const navigate = useNavigate();
  const { id: urlId } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { data: userOrders } = useOrders();

  const [searchInput, setSearchInput] = useState(urlId || "");
  const [phoneInput, setPhoneInput] = useState("");
  const [activePhone, setActivePhone] = useState<string | null>(null);
  const [activeTrackingCode, setActiveTrackingCode] = useState<string | null>(urlId || null);
  const [order, setOrder] = useState<any>(null);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(Boolean(urlId));
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (urlId) {
      setActiveTrackingCode(urlId);
    }
  }, [urlId]);

  useEffect(() => {
    if (!activeTrackingCode) {
      setOrder(null);
      setTimeline([]);
      setItems([]);
      setLoading(false);
      setNotFound(false);
      return;
    }

    let mounted = true;
    setLoading(true);
    setNotFound(false);

    // Call public get_order_tracking RPC
    (supabase.rpc as any)("get_order_tracking", { p_tracking_code: activeTrackingCode.trim(), p_phone: activePhone })
      .then(({ data, error }: any) => {
        if (!mounted) return;
        if (error || !data || !data.order) {
          setOrder(null);
          setTimeline([]);
          setItems([]);
          setNotFound(true);
        } else {
          setOrder(data.order);
          setTimeline(data.timeline ?? []);
          setItems(data.items ?? []);
          setNotFound(false);
        }
        setLoading(false);
      })
      .catch(() => {
        if (mounted) {
          setOrder(null);
          setNotFound(true);
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [activeTrackingCode, activePhone]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchInput.trim()) return;
    setActivePhone(phoneInput.trim() || null);
    setActiveTrackingCode(searchInput.trim());
  };

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <h1 className="text-base font-bold flex items-center gap-1.5">
          <Truck className="w-4 h-4" /> تتبع مسار الشحنة
        </h1>
        <div className="w-5" />
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6" dir="rtl">
        {/* Breadcrumb / Top Bar (desktop) */}
        <div className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6">
          <div>
            <h1 className="text-2xl font-black text-foreground">تتبع مسار الشحنة</h1>
            <p className="text-sm text-muted-foreground mt-1">
              متابعة حالة الطلبات ومسار الشحن والتوصيل لحظة بلحظة
            </p>
          </div>
          {order && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setActiveTrackingCode(null);
                setOrder(null);
                setNotFound(false);
                navigate("/order-tracking");
              }}
              className="gap-2 text-xs font-bold"
            >
              <Search className="w-3.5 h-3.5" />
              تتبع طلب آخر
            </Button>
          )}
        </div>

        {/* Tracking Search Box */}
        <div className="bg-card border border-border/70 rounded-2xl p-6 shadow-sm mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="أدخل رقم الطلب (مثال: ORD-123456)..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="pr-10 h-12 rounded-xl text-sm"
              />
            </div>
            <Input
              placeholder="رقم الجوال المستخدم في الطلب"
              inputMode="tel"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              className="h-12 rounded-xl text-sm sm:max-w-[220px]"
            />
            <Button
              type="submit"
              disabled={loading || !searchInput.trim()}
              className="h-12 px-6 rounded-xl font-bold gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Truck className="w-4 h-4" />}
              تتبع الشحنة
            </Button>
          </form>
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" />
            <p className="text-sm text-muted-foreground">جاري جلب تفاصيل الشحنة...</p>
          </div>
        )}

        {/* Not Found State */}
        {!loading && notFound && (
          <div className="text-center py-16 bg-card rounded-2xl border border-border/60 p-6 shadow-sm mb-8">
            <AlertCircle className="w-12 h-12 text-destructive/50 mx-auto mb-3" />
            <h3 className="text-base font-bold text-foreground">لم يتم العثور على الطلب</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-md mx-auto">
              يرجى التحقق من صحة رقم الطلب المدخل والمحاولة مرة أخرى، أو التواصل مع خدمة العملاء للمساعدة.
            </p>
          </div>
        )}

        {/* Active Order Tracking Result */}
        {!loading && order && (
          <div className="grid md:grid-cols-12 gap-8 items-start mb-10">
            {/* Timeline Column */}
            <div className="md:col-span-6 space-y-4">
              <OrderTimelineCard
                orderStatus={order.status}
                timeline={timeline}
                orderCreatedAt={order.created_at}
              />
            </div>

            {/* Order Details Column */}
            <div className="md:col-span-6 space-y-4">
              <OrderDetailsCard order={order} items={items} />
            </div>
          </div>
        )}

        {/* If user is logged in, show their recent orders for quick tracking */}
        {user && userOrders && userOrders.length > 0 && (
          <RecentOrdersTrackingGrid
            orders={userOrders}
            onSelectOrder={(code) => setActiveTrackingCode(code)}
            onViewAllOrders={() => navigate("/orders")}
          />
        )}
      </div>
    </AppLayout>
  );
};

export default OrderTracking;
