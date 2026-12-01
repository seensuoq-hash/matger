import { useState } from "react";
import { ArrowRight, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useCurrency } from "@/contexts/CurrencyContext";
import YemenPaymentSelector from "@/features/checkout/components/YemenPaymentSelector";
import CurrencyConverterSidebar from "@/components/payment/CurrencyConverterSidebar";
import StoreAccountsGrid from "@/components/payment/StoreAccountsGrid";
import { toast } from "sonner";

const PaymentMethods = () => {
  const navigate = useNavigate();
  const { format } = useCurrency();
  const [selectedExchange, setSelectedExchange] = useState<string | null>(null);
  const [transferType, setTransferType] = useState<"name" | "account">("name");
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    toast.success(`تم نسخ ${label}`);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setReceiptImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const exampleAmount = 500;

  const handleSelectExchangeFromGrid = (exchangeId: string) => {
    setSelectedExchange(exchangeId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">طرق الدفع</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">طرق الدفع والتحويل المعتمدة</h1>
          <p className="text-sm text-muted-foreground mt-1">
            خيارات دفع مرنة وموثوقة تناسب جميع العملاء في مختلف المحافظات
          </p>
        </div>
        <button
          onClick={() => navigate(-1)}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
        >
          <ArrowRight className="w-4 h-4" /> رجوع
        </button>
      </div>

      <div className="md:grid md:grid-cols-12 md:gap-8 items-start" dir="rtl">
        {/* Currency Sidebar */}
        <CurrencyConverterSidebar exampleAmount={exampleAmount} />

        {/* Main Content Area */}
        <div className="md:col-span-8 space-y-6">
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm p-5 space-y-4">
            <h2 className="text-base font-bold flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" /> خيارات السداد والتحويل
            </h2>
            <YemenPaymentSelector
              selectedPayment="transfer"
              onSelectPayment={() => {}}
              selectedExchange={selectedExchange}
              onSelectExchange={setSelectedExchange}
              transferType={transferType}
              onTransferTypeChange={setTransferType}
              senderName={senderName}
              onSenderNameChange={setSenderName}
              senderPhone={senderPhone}
              onSenderPhoneChange={setSenderPhone}
              receiptImage={receiptImage}
              onReceiptUpload={handleReceiptUpload}
              totalFormatted={format(exampleAmount)}
              copiedLabel={copied}
              onCopyText={copyToClipboard}
              showCodOption={false}
            />
          </div>

          {/* Interactive Accounts Table */}
          <StoreAccountsGrid onSelectExchange={handleSelectExchangeFromGrid} />
        </div>
      </div>
    </AppLayout>
  );
};

export default PaymentMethods;
