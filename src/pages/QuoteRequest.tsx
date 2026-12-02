import React from "react";
import { ArrowRight, Send, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { QuoteHistoryTable } from "@/components/quotes/QuoteHistoryTable";
import { QuoteHowItWorksSidebar } from "@/components/quotes/QuoteHowItWorksSidebar";
import { QuoteRequestForm } from "@/components/quotes/QuoteRequestForm";
import { useQuoteRequest } from "@/components/quotes/useQuoteRequest";
import {
  QuoteDesktopHeader,
  QuoteMobileTabSwitcher,
} from "@/components/quotes/QuoteTabSwitcher";

const QuoteRequest: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeTab,
    setActiveTab,
    myQuotes,
    loadingQuotes,
    form,
    setForm,
    photoPreview,
    saving,
    handlePhotoSelect,
    handleSubmit,
  } = useQuoteRequest();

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

      <QuoteDesktopHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        quotesCount={myQuotes.length}
      />
      <QuoteMobileTabSwitcher
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        quotesCount={myQuotes.length}
      />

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
