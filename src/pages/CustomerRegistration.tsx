import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { customerTypes, CustomerType } from "@/data/yemenData";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { uploadToStorage } from "@/lib/storage";
import { toast } from "sonner";
import { CustomerTypeSelection } from "@/components/registration/CustomerTypeSelection";
import { CustomerRegistrationForm } from "@/components/registration/CustomerRegistrationForm";

const CustomerRegistration: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedType, setSelectedType] = useState<CustomerType | null>(null);
  const [step, setStep] = useState<"select" | "form">("select");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    workshopName: "",
    workshopAddress: "",
    orgName: "",
    officialName: "",
    businessName: "",
    commercialReg: "",
  });
  const [documentImage, setDocumentImage] = useState<string | null>(null);
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocumentFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setDocumentImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً لإرسال طلب توثيق الحساب");
      navigate("/auth");
      return;
    }
    if (!agreed) {
      toast.error("يرجى الموافقة على الشروط والأحكام");
      return;
    }
    if (!formData.name || !formData.phone) {
      toast.error("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    setSubmitting(true);
    try {
      let docUrl = null;
      if (documentFile) {
        toast.info("جارِ رفع وثيقة التوثيق...");
        docUrl = await uploadToStorage("documents", documentFile, user.id);
      }

      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: formData.name.trim(),
          phone: formData.phone.trim(),
          customer_type: selectedType || "retail",
          status: "معلق",
          document_url: docUrl,
        })
        .eq("id", user.id);

      if (error) throw error;

      await supabase.from("activity_log").insert({
        action: "طلب ترقية حساب",
        category: "العملاء",
        details: `قدم العميل ${formData.name} طلب ترقية إلى فئة ${selectedType}`,
        user_name: formData.name,
      });

      toast.success("تم إرسال طلب توثيق الحساب بنجاح! سيتم مراجعته وتفعيله من الإدارة");
      navigate("/profile");
    } catch (err: any) {
      toast.error(err.message || "حدث خطأ أثناء إرسال الطلب");
    } finally {
      setSubmitting(false);
    }
  };

  const selectedInfo = customerTypes.find((c) => c.type === selectedType);

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button
          onClick={() => (step === "form" ? setStep("select") : navigate(-1))}
          aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">
          {step === "select" ? "نوع الحساب" : "تسجيل حساب"}
        </p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div
        className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6"
        dir="rtl"
      >
        <div>
          <h1 className="text-2xl font-black text-foreground">
            {step === "select"
              ? "برنامج حسابات العملاء والشركاء"
              : `تسجيل حساب — ${selectedInfo?.label || ""}`}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {step === "select"
              ? "اختر نوع الحساب المناسب لنشاطك للحصول على خصومات حصرية وتسهيلات دفع مخصصة"
              : "أكمل بيانات التسجيل الخاصة بحسابك للاستفادة من المزايا والأسعار الخاصة"}
          </p>
        </div>
        <button
          onClick={() => (step === "form" ? setStep("select") : navigate(-1))}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
        >
          <ArrowRight className="w-4 h-4" /> {step === "form" ? "تغيير نوع الحساب" : "رجوع"}
        </button>
      </div>

      <div className="space-y-6" dir="rtl">
        {step === "select" ? (
          <CustomerTypeSelection
            onSelectType={(type) => {
              setSelectedType(type);
              setStep("form");
            }}
          />
        ) : (
          selectedType && (
            <CustomerRegistrationForm
              selectedType={selectedType}
              formData={formData}
              setFormData={setFormData}
              documentImage={documentImage}
              handleDocUpload={handleDocUpload}
              agreed={agreed}
              setAgreed={setAgreed}
              handleSubmit={handleSubmit}
              submitting={submitting}
            />
          )
        )}
      </div>
    </AppLayout>
  );
};

export default CustomerRegistration;
