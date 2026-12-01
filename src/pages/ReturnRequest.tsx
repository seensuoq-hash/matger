import React, { useState, useEffect } from "react";
import { ArrowRight, PlusCircle, Table as TableIcon, Loader2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { uploadToStorage } from "@/lib/storage";
import { toast } from "sonner";
import { ReturnHistoryTable } from "@/components/returns/ReturnHistoryTable";
import { ReturnPolicySidebar } from "@/components/returns/ReturnPolicySidebar";
import { ReturnRequestForm } from "@/components/returns/ReturnRequestForm";

interface OrderContext {
  orderId?: string;
  orderNumber?: string;
  productName?: string;
  deliveredAt?: string;
}

const ReturnRequest: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const orderCtx = (location.state || {}) as OrderContext;

  const [activeTab, setActiveTab] = useState<"new" | "history">("new");
  const [myReturns, setMyReturns] = useState<any[]>([]);
  const [loadingReturns, setLoadingReturns] = useState(false);
  const [productName, setProductName] = useState(orderCtx.productName || "");
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  // Fetch previous return requests
  useEffect(() => {
    if (!user) return;
    let mounted = true;
    (async () => {
      setLoadingReturns(true);
      try {
        const { data, error } = await supabase
          .from("returns")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (!error && data && mounted) {
          setMyReturns(data);
        }
      } finally {
        if (mounted) setLoadingReturns(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [user]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newFiles = Array.from(files).slice(0, 4 - imageFiles.length);
    setImageFiles((prev) => [...prev, ...newFiles]);

    newFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => setImages((prev) => [...prev, ev.target?.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async () => {
    if (!selectedReason) {
      toast.error("يرجى اختيار سبب الإرجاع");
      return;
    }
    if (!productName.trim()) {
      toast.error("يرجى إدخال اسم المنتج");
      return;
    }
    setSaving(true);
    try {
      const uploadedUrls: string[] = [];
      if (imageFiles.length > 0) {
        toast.info("جارِ رفع صور فحص القطعة...");
        for (const file of imageFiles) {
          const url = await uploadToStorage("returns", file, user?.id || "returns");
          uploadedUrls.push(url);
        }
      }

      const { error } = await supabase.from("returns").insert({
        user_id: user?.id || null,
        order_id: orderCtx.orderId || null,
        return_number: `RET-${Date.now().toString().slice(-6)}`,
        product_name: productName.trim(),
        reason: selectedReason,
        notes: details || null,
        photo_urls: uploadedUrls,
      });
      if (error) throw error;
      toast.success("تم إرسال طلب الإرجاع بنجاح! سيتم مراجعته خلال 48 ساعة");
      setActiveTab("history");
    } catch (err: any) {
      toast.error(err.message || "تعذر إرسال طلب الإرجاع");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">إرجاع واستبدال</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div
        className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6"
        dir="rtl"
      >
        <div>
          <h1 className="text-2xl font-black text-foreground">طلب إرجاع أو استبدال منتج</h1>
          <p className="text-sm text-muted-foreground mt-1">
            إدارة طلبات الإرجاع ومتابعة مواعيد الفحص والاسترداد المالي في جدول إكسل تفاعلي
          </p>
        </div>

        {/* Tab switcher: Form vs Grid */}
        <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border">
          <button
            onClick={() => setActiveTab("new")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "new"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5 text-primary" />
            <span>طلب إرجاع جديد</span>
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === "history"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <TableIcon className="w-3.5 h-3.5 text-primary" />
            <span>سجل المرتجعات (إكسل)</span>
            {myReturns.length > 0 && (
              <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.2 rounded-full font-mono">
                {myReturns.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="md:hidden flex gap-2 mb-4 px-4" dir="rtl">
        <button
          onClick={() => setActiveTab("new")}
          className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
            activeTab === "new"
              ? "bg-primary text-primary-foreground border-primary shadow-sm"
              : "bg-card text-muted-foreground border-border"
          }`}
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>طلب جديد</span>
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
            activeTab === "history"
              ? "bg-primary text-primary-foreground border-primary shadow-sm"
              : "bg-card text-muted-foreground border-border"
          }`}
        >
          <TableIcon className="w-3.5 h-3.5" />
          <span>المرتجعات ({myReturns.length})</span>
        </button>
      </div>

      {activeTab === "history" ? (
        <ReturnHistoryTable returns={myReturns} loading={loadingReturns} />
      ) : (
        <div className="md:grid md:grid-cols-12 md:gap-8 items-start" dir="rtl">
          <div className="md:col-span-8 space-y-6">
            <ReturnRequestForm
              orderCtx={orderCtx}
              step={step}
              setStep={setStep}
              productName={productName}
              setProductName={setProductName}
              selectedReason={selectedReason}
              setSelectedReason={setSelectedReason}
              details={details}
              setDetails={setDetails}
              images={images}
              setImages={setImages}
              handleImageUpload={handleImageUpload}
              handleSubmit={handleSubmit}
              saving={saving}
            />
          </div>

          <div className="md:col-span-4 space-y-4 mb-6 md:mb-0">
            <ReturnPolicySidebar />
          </div>
        </div>
      )}

      {/* Mobile Sticky CTA */}
      {activeTab === "new" && (
        <div
          className="md:hidden sticky bottom-[var(--bottom-nav-height)] bg-card border-t border-border px-4 py-3 z-20"
          dir="rtl"
        >
          <button
            onClick={() => {
              if (step < 2) setStep(step + 1);
              else handleSubmit();
            }}
            disabled={saving}
            className="w-full bg-primary text-primary-foreground font-bold text-sm py-3.5 rounded-xl active:scale-[0.97] transition-transform shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            {step === 2 ? "إرسال طلب الإرجاع" : "التالي"}
          </button>
        </div>
      )}
    </AppLayout>
  );
};

export default ReturnRequest;
