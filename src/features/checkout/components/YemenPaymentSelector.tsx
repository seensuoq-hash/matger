import React from "react";
import { Banknote, Building2, Smartphone, Check } from "lucide-react";
import { useStoreAccounts } from "@/hooks/useStoreAccounts";
import { ExchangeSelectorGrid } from "./yemen-payment/ExchangeSelectorGrid";
import { ExchangeAccountDetails } from "./yemen-payment/ExchangeAccountDetails";
import { SenderReceiptForm } from "./yemen-payment/SenderReceiptForm";

interface YemenPaymentSelectorProps {
  selectedPayment: string;
  onSelectPayment: (type: string) => void;
  selectedExchange: string | null;
  onSelectExchange: (id: string | null) => void;
  transferType: "name" | "account";
  onTransferTypeChange: (type: "name" | "account") => void;
  senderName: string;
  onSenderNameChange: (name: string) => void;
  senderPhone: string;
  onSenderPhoneChange: (phone: string) => void;
  receiptImage: string | null;
  onReceiptUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  totalFormatted: string;
  copiedLabel: string | null;
  onCopyText: (text: string, label: string) => void;
  showCodOption?: boolean;
}

export const YemenPaymentSelector: React.FC<YemenPaymentSelectorProps> = ({
  selectedPayment,
  onSelectPayment,
  selectedExchange,
  onSelectExchange,
  transferType,
  onTransferTypeChange,
  senderName,
  onSenderNameChange,
  senderPhone,
  onSenderPhoneChange,
  receiptImage,
  onReceiptUpload,
  totalFormatted,
  copiedLabel,
  onCopyText,
  showCodOption = true,
}) => {
  const { data: storeAccounts = [] } = useStoreAccounts();
  const selectedAccount = selectedExchange
    ? storeAccounts.find((a) => a.exchangeId === selectedExchange)
    : null;

  return (
    <div className="space-y-4">
      {showCodOption && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              onSelectPayment("cod");
              onSelectExchange(null);
            }}
            className={`w-full bg-background rounded-xl p-3 md:p-4 flex items-center gap-3 transition-all ${
              selectedPayment === "cod"
                ? "border-2 border-primary ring-2 ring-primary/10 shadow-sm"
                : "border border-border hover:border-primary/40"
            }`}
          >
            <div className="w-9 h-9 md:w-12 md:h-12 bg-success/10 rounded-xl flex items-center justify-center shrink-0">
              <Banknote className="w-6 h-6 text-success" />
            </div>
            <div className="flex-1 text-right">
              <p className="text-sm font-bold">الدفع عند الاستلام</p>
              <p className="text-xs text-muted-foreground mt-0.5">ادفع نقداً عند استلام الشحنة</p>
            </div>
            {selectedPayment === "cod" && <Check className="w-5 h-5 text-primary shrink-0" />}
          </button>

          <button
            type="button"
            onClick={() => onSelectPayment("transfer")}
            className={`w-full bg-background rounded-xl p-3 md:p-4 flex items-center gap-3 transition-all ${
              selectedPayment === "transfer"
                ? "border-2 border-primary ring-2 ring-primary/10 shadow-sm"
                : "border border-border hover:border-primary/40"
            }`}
          >
            <div className="w-9 h-9 md:w-12 md:h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 text-right">
              <p className="text-sm font-bold">تحويل عبر شبكات الصرافة</p>
              <p className="text-xs text-muted-foreground mt-0.5">الكريمي، العمقي، البسيري، القطيبي...</p>
            </div>
            {selectedPayment === "transfer" && <Check className="w-5 h-5 text-primary shrink-0" />}
          </button>
        </div>
      )}

      {selectedPayment === "cod" && showCodOption && (
        <div className="bg-success/5 rounded-xl p-3 md:p-4 border border-success/20 animate-fade-in">
          <p className="text-xs text-muted-foreground leading-relaxed">
            سيقوم مندوب الشحن بتحصيل المبلغ الإجمالي ({totalFormatted}) نقداً عند التسليم. نوفر إمكانية الدفع بمختلف العملات المعتمدة.
          </p>
        </div>
      )}

      {selectedPayment === "transfer" && (
        <div className="bg-card rounded-2xl border border-border p-3.5 md:p-5 shadow-sm space-y-4 animate-fade-in-up">
          <div className="flex bg-muted rounded-xl p-1 gap-1">
            <button
              type="button"
              onClick={() => onTransferTypeChange("name")}
              className={`flex-1 text-xs font-bold py-2.5 rounded-lg transition-all ${
                transferType === "name" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              <Smartphone className="w-4 h-4 inline ml-1.5" /> تحويل بالاسم ورقم الهاتف
            </button>
            <button
              type="button"
              onClick={() => onTransferTypeChange("account")}
              className={`flex-1 text-xs font-bold py-2.5 rounded-lg transition-all ${
                transferType === "account" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
              }`}
            >
              <Building2 className="w-4 h-4 inline ml-1.5" /> تحويل إلى رقم الحساب
            </button>
          </div>

          <ExchangeSelectorGrid
            selectedExchange={selectedExchange}
            onSelectExchange={onSelectExchange}
          />

          {selectedExchange && !selectedAccount && (
            <div className="bg-muted/40 border border-border rounded-xl p-3.5 text-center space-y-1 animate-fade-in">
              <p className="text-xs font-bold text-foreground">التحويل عبر هذه الشبكة غير متاح حالياً</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                يمكنك اختيار الدفع عند الاستلام، أو التواصل مع الدعم من صفحة المحادثة لإتمام طلبك.
              </p>
            </div>
          )}

          {selectedAccount && (
            <ExchangeAccountDetails
              selectedAccount={selectedAccount}
              transferType={transferType}
              totalFormatted={totalFormatted}
              copiedLabel={copiedLabel}
              onCopyText={onCopyText}
            />
          )}

          {selectedExchange && selectedAccount && (
            <SenderReceiptForm
              senderName={senderName}
              onSenderNameChange={onSenderNameChange}
              senderPhone={senderPhone}
              onSenderPhoneChange={onSenderPhoneChange}
              receiptImage={receiptImage}
              onReceiptUpload={onReceiptUpload}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default YemenPaymentSelector;
