import { CheckCircle, Package, ArrowRight, Copy } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";

interface OrderState {
  orderNumber: string;
  orderId: string;
  total: number;
  paymentMethod: string;
  estimatedDays: string;
  address: { city: string; detail: string; name: string; phone: string } | null;
}

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as OrderState | null) ?? null;
  const [orderNumber, setOrderNumber] = useState(state?.orderNumber ?? "------");

  useEffect(() => {
    if (!state) navigate("/orders", { replace: true });
  }, [state, navigate]);

  if (!state) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </AppLayout>
    );
  }

  const total = Number(state.total) || 0;
  const paymentMethod = state.paymentMethod ?? "—";
  const estimatedDays = state.estimatedDays ?? "2-4 أيام عمل";
  const addressLine = state.address ? `${state.address.city}، ${state.address.detail}` : "—";

  const copyOrderNumber = () => {
    navigator.clipboard.writeText(orderNumber);
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto my-4 md:my-8 p-4 md:p-6 md:p-10 bg-card border border-border rounded-2xl md:rounded-3xl shadow-sm text-center" dir="rtl">
        <div className="w-14 h-14 md:w-20 md:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-5 animate-fade-in">
          <CheckCircle className="w-9 h-9 md:w-12 md:h-12 text-success" />
        </div>
        <h1 className="text-xl md:text-2xl md:text-3xl font-black mb-2 text-foreground animate-fade-in-up">تم تأكيد الطلب بنجاح! 🎉</h1>
        <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6 animate-fade-in-up">شكراً لك، تم استلام طلبك وجاري مراجعته وتجهيزه للشحن السريع</p>

        <div className="bg-muted/40 rounded-2xl p-3.5 md:p-5 border border-border w-full mb-4 md:mb-6 animate-fade-in-up">
          <p className="text-xs text-muted-foreground mb-1 font-medium">رقم التتبع المرجعي</p>
          <div className="flex items-center justify-center gap-3">
            <span className="text-xl md:text-2xl md:text-3xl font-black text-primary font-mono">{orderNumber}</span>
            <button onClick={copyOrderNumber} aria-label="نسخ رقم الطلب" className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center hover:bg-primary/20 active:scale-95 transition-all">
              <Copy className="w-4 h-4 text-primary" />
            </button>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-3.5 md:p-5 border border-border w-full space-y-3.5 mb-4 md:mb-6 text-sm animate-fade-in-up">
          <div className="flex justify-between"><span className="text-muted-foreground">المبلغ الإجمالي</span><span className="font-black text-foreground text-base">SAR {total.toFixed(2)}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">طريقة الدفع</span><span className="font-semibold text-foreground">{paymentMethod}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">مدة التوصيل المقدرة</span><span className="font-semibold text-foreground">{estimatedDays}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">عنوان التسليم</span><span className="font-semibold text-foreground text-left">{addressLine}</span></div>
        </div>

        <div className="bg-muted/30 rounded-2xl p-3.5 md:p-5 border border-border w-full mb-5 md:mb-8 text-right animate-fade-in-up">
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center">
              <div className="w-9 h-9 bg-success rounded-full flex items-center justify-center shadow-sm"><CheckCircle className="w-5 h-5 text-success-foreground" /></div>
              <div className="w-0.5 h-10 bg-border" />
              <div className="w-9 h-9 bg-muted rounded-full flex items-center justify-center border border-border"><Package className="w-5 h-5 text-muted-foreground" /></div>
            </div>
            <div className="flex-1 space-y-4 md:space-y-6">
              <div><p className="text-sm font-bold text-success">تم استلام وتأكيد الطلب</p><p className="text-xs text-muted-foreground">الآن</p></div>
              <div><p className="text-sm font-semibold text-muted-foreground">قيد التجهيز والتغليف</p><p className="text-xs text-muted-foreground">في انتظار التسليم لشركة الشحن</p></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          <button onClick={() => navigate(`/order-tracking/${state.orderId}`)} className="w-full bg-primary text-primary-foreground font-bold text-sm py-2.5 md:py-3.5 rounded-xl hover:bg-primary/90 active:scale-[0.98] transition-all shadow-md flex items-center justify-center gap-2">
            <Package className="w-4 h-4" /> تتبع تفاصيل الشحنة
          </button>
          <button onClick={() => navigate("/")} className="w-full border-2 border-border hover:border-primary text-foreground font-bold text-sm py-2.5 md:py-3.5 rounded-xl hover:bg-muted/50 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <ArrowRight className="w-4 h-4 rotate-180" /> متابعة التسوق
          </button>
        </div>
      </div>
    </AppLayout>
  );
};

export default OrderConfirmation;
