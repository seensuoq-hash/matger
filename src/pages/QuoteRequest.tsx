import React, { useState, useEffect } from "react";
import { ArrowRight, Send, Loader2, Table as TableIcon, PlusCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { vehicleMakes } from "@/data/products";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { uploadToStorage } from "@/lib/storage";
import { toast } from "sonner";
import { QuoteHistoryTable } from "@/components/quotes/QuoteHistoryTable";
import { QuoteHowItWorksSidebar } from "@/components/quotes/QuoteHowItWorksSidebar";
import { QuoteRequestForm } from "@/components/quotes/QuoteRequestForm";

const QuoteRequest: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"new" | "history">("new");
  const [myQuotes, setMyQuotes] = useState<any[]>([]);
  const [loadingQuotes, setLoadingQuotes] = useState(false);
  const [form, setForm] = useState({
    make: "",
    model: "",
    year: "",
    partName: "",
    oem: "",
    notes: "",
    qty: "1",
  });
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fetch user's previous quotes
  useEffect(() => {
    if (!user) return;
    let mounted = true;
    (async () => {
      setLoadingQuotes(true);
      try {
        const { data, error } = await supabase
          .from("quote_requests")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (!error && data && mounted) {
          setMyQuotes(data);
        }
      } finally {
        if (mounted) setLoadingQuotes(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [user, submitted]);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!form.partName.trim()) {
      toast.error("يرجى إدخال اسم القطعة");
      return;
    }
    setSaving(true);
    try {
      let photoUrl: string | null = null;
      if (photoFile) {
        toast.info("جارِ رفع صورة القطعة أو الاستمارة...");
        photoUrl = await uploadToStorage("quotes", photoFile, user?.id || "quotes");
      }

      const selectedMake = vehicleMakes.find((m) => m.id === form.make);
      const { error } = await supabase.from("quote_requests").insert({
        user_id: user?.id || null,
        vehicle_make: selectedMake?.name || form.make,
        vehicle_model: form.model,
        vehicle_year: form.year,
        part_name: form.partName.trim(),
        oem: form.oem.trim(),
        qty: parseInt(form.qty, 10) || 1,
        notes: form.notes.trim(),
        photo_url: photoUrl,
      });
      if (error) throw error;
      toast.success("تم إرسال طلب التسعير بنجاح، سنراجعه ونرد عليك قريباً");
      setSubmitted(true);
      setForm({ make: "", model: "", year: "", partName: "", oem: "", notes: "", qty: "1" });
      setPhotoFile(null);
      setPhotoPreview(null);
      setActiveTab("history");
    } catch (err: any) {
      toast.error(err.message || "تعذر إرسال الطلب");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground promo-header px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">طلبات التسعير</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div
        className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6"
        dir="rtl"
      >
        <div>
          <h1 className="text-2xl font-black text-foreground">
            طلبات تسعير قطع الغيار الخاصة
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            اطلب تسعير أي قطعة نادرة وسجل طلباتك في جدول إكسل تفاعلي متكامل لمتابعة عروض الأسعار
          </p>
        </div>

        {/* Tab switcher: New Form vs Excel Grid */}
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
            <span>طلب تسعير جديد</span>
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
            <span>سجل طلباتي (جدول إكسل)</span>
            {myQuotes.length > 0 && (
              <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.2 rounded-full font-mono">
                {myQuotes.length}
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
              ? "bg-primary text-primary-foreground border-primary shadow-sm promo-tab-active"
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
              ? "bg-primary text-primary-foreground border-primary shadow-sm promo-tab-active"
              : "bg-card text-muted-foreground border-border"
          }`}
        >
          <TableIcon className="w-3.5 h-3.5" />
          <span>سجل التسعيرات ({myQuotes.length})</span>
        </button>
      </div>

      {activeTab === "history" ? (
        <QuoteHistoryTable quotes={myQuotes} loading={loadingQuotes} />
      ) : (
        <div className="pb-24 md:pb-0 md:grid md:grid-cols-12 md:gap-8 items-start" dir="rtl">
          <div className="md:col-span-8 space-y-6">
            <QuoteRequestForm
              form={form}
              setForm={setForm}
              photoPreview={photoPreview}
              handlePhotoSelect={handlePhotoSelect}
              handleSubmit={handleSubmit}
              saving={saving}
            />
          </div>

          <div className="md:col-span-4">
            <QuoteHowItWorksSidebar />
          </div>
        </div>
      )}

      {/* Mobile Sticky CTA */}
      {activeTab === "new" && (
        <div className="md:hidden fixed bottom-[var(--bottom-nav-height)] left-0 right-0 p-3 bg-card/95 backdrop-blur border-t border-border z-10">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="w-full bg-primary text-primary-foreground font-bold text-sm py-3 rounded-xl active:scale-[0.98] transition-transform shadow-md flex items-center justify-center gap-2 disabled:opacity-60 promo-cta"
          >
            {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />} إرسال
            طلب عرض السعر
          </button>
        </div>
      )}
    </AppLayout>
  );
};

export default QuoteRequest;
