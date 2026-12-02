import React from "react";
import { ArrowRight, CreditCard } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import CheckoutProgress from "../components/CheckoutProgress";
import YemenPaymentSelector from "../components/YemenPaymentSelector";
import CheckoutAddressStep from "../components/CheckoutAddressStep";
import CheckoutReviewStep from "../components/CheckoutReviewStep";
import CheckoutSummarySidebar from "../components/CheckoutSummarySidebar";
import ProductSuggestions from "@/components/product/ProductSuggestions";
import { useCheckoutManager } from "../hooks/useCheckoutManager";

const Checkout: React.FC = () => {
  const {
    navigate,
    items,
    subtotal,
    coupon,
    discount,
    discountAmount,
    afterDiscount,
    vat,
    total,
    totalItems,
    deliveryFee,
    zone,
    format,
    currency,
    setCurrencyCode,
    user,
    addresses,
    selectedAddress,
    setSelectedAddress,
    selectedAddr,
    selectedPayment,
    setSelectedPayment,
    selectedExchange,
    setSelectedExchange,
    transferType,
    setTransferType,
    senderName,
    setSenderName,
    senderPhone,
    setSenderPhone,
    receiptImage,
    notes,
    setNotes,
    step,
    setStep,
    copied,
    submitting,
    copyToClipboard,
    handleReceiptUpload,
    handleNext,
  } = useCheckoutManager();

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button
          onClick={() => (step > 0 ? setStep(step - 1) : navigate(-1))}
          aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">إتمام الطلب</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div
        className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-4 md:mb-6"
        dir="rtl"
      >
        <div>
          <h1 className="text-xl md:text-2xl font-black text-foreground">إتمام الطلب</h1>
          <p className="text-sm text-muted-foreground mt-1">
            أكمل بيانات التوصيل والدفع لتأكيد طلبك
          </p>
        </div>
        <button
          onClick={() => (step > 0 ? setStep(step - 1) : navigate(-1))}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
        >
          <ArrowRight className="w-4 h-4" /> العودة
        </button>
      </div>

      <div className="px-4 md:px-0 space-y-4 md:space-y-6 pb-28 md:pb-12" dir="rtl">
        <CheckoutProgress step={step} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-start">
          <div className="lg:col-span-7 xl:col-span-8 space-y-4 md:space-y-6">
            {step === 0 && (
              <CheckoutAddressStep
                currency={currency}
                setCurrencyCode={setCurrencyCode}
                addresses={addresses}
                selectedAddress={selectedAddress}
                setSelectedAddress={setSelectedAddress}
                selectedAddr={selectedAddr}
                zone={zone}
                deliveryFee={deliveryFee}
                subtotal={subtotal}
                format={format}
              />
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-primary" /> طريقة الدفع
                  </h2>
                </div>

                <YemenPaymentSelector
                  selectedPayment={selectedPayment}
                  onSelectPayment={setSelectedPayment}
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
                  totalFormatted={format(total)}
                  copiedLabel={copied}
                  onCopyText={copyToClipboard}
                />
              </div>
            )}

            {step === 2 && (
              <CheckoutReviewStep
                selectedAddr={selectedAddr}
                selectedPayment={selectedPayment}
                selectedExchange={selectedExchange}
                transferType={transferType}
                senderName={senderName}
                senderPhone={senderPhone}
                notes={notes}
                onNotesChange={setNotes}
              />
            )}
          </div>

          <CheckoutSummarySidebar
            items={items}
            totalItems={totalItems}
            subtotal={subtotal}
            discount={discount}
            discountAmount={discountAmount}
            afterDiscount={afterDiscount}
            vat={vat}
            deliveryFee={deliveryFee}
            total={total}
            currency={currency}
            format={format}
            step={step}
            submitting={submitting}
            onNext={handleNext}
            onCurrencyChange={setCurrencyCode}
          />
        </div>

        <ProductSuggestions currentProductId="" />
      </div>
    </AppLayout>
  );
};

export default Checkout;
