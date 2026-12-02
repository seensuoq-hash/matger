import React from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { ReturnHistoryTable } from "@/components/returns/ReturnHistoryTable";
import { ReturnPolicySidebar } from "@/components/returns/ReturnPolicySidebar";
import { ReturnRequestForm } from "@/components/returns/ReturnRequestForm";
import { useReturnRequest, OrderContext } from "@/components/returns/useReturnRequest";
import {
  ReturnsDesktopHeader,
  ReturnsMobileTabSwitcher,
} from "@/components/returns/ReturnsTabSwitcher";

const ReturnRequest: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderCtx = (location.state || {}) as OrderContext;

  const {
    activeTab,
    setActiveTab,
    myReturns,
    loadingReturns,
    productName,
    setProductName,
    selectedReason,
    setSelectedReason,
    details,
    setDetails,
    images,
    setImages,
    step,
    setStep,
    saving,
    handleImageUpload,
    handleSubmit,
  } = useReturnRequest(orderCtx);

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

      <ReturnsDesktopHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        returnsCount={myReturns.length}
      />
      <ReturnsMobileTabSwitcher
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        returnsCount={myReturns.length}
      />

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
