import React from "react";
import { Check, Copy } from "lucide-react";
import type { StoreAccount } from "@/data/yemenData";

interface ExchangeAccountDetailsProps {
  selectedAccount: StoreAccount;
  transferType: "name" | "account";
  totalFormatted: string;
  copiedLabel: string | null;
  onCopyText: (text: string, label: string) => void;
}

export const ExchangeAccountDetails: React.FC<ExchangeAccountDetailsProps> = ({
  selectedAccount,
  transferType,
  totalFormatted,
  copiedLabel,
  onCopyText,
}) => {
  return (
    <div className="bg-primary/5 rounded-xl p-4 border border-primary/20 space-y-3 animate-fade-in">
      <p className="text-xs font-bold text-primary">
        {transferType === "name" ? "بيانات التحويل بالاسم:" : "بيانات الحساب البنكي:"}
      </p>

      {transferType === "account" ? (
        <>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">رقم الحساب</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold font-mono">{selectedAccount.accountNumber}</span>
              <button
                type="button"
                onClick={() => onCopyText(selectedAccount.accountNumber, "رقم الحساب")}
                className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20"
              >
                {copiedLabel === "رقم الحساب" ? (
                  <Check className="w-3.5 h-3.5 text-success" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-primary" />
                )}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">اسم الحساب</span>
            <span className="text-sm font-semibold">{selectedAccount.accountName}</span>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">اسم المستلم</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">{selectedAccount.accountName}</span>
              <button
                type="button"
                onClick={() => onCopyText(selectedAccount.accountName, "الاسم")}
                className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20"
              >
                {copiedLabel === "الاسم" ? (
                  <Check className="w-3.5 h-3.5 text-success" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-primary" />
                )}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">رقم الهاتف</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold font-mono">+967 {selectedAccount.phone}</span>
              <button
                type="button"
                onClick={() => onCopyText(selectedAccount.phone, "الهاتف")}
                className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center hover:bg-primary/20"
              >
                {copiedLabel === "الهاتف" ? (
                  <Check className="w-3.5 h-3.5 text-success" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-primary" />
                )}
              </button>
            </div>
          </div>
        </>
      )}

      {totalFormatted && (
        <div className="border-t border-primary/10 pt-2.5 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">المبلغ الإجمالي للتحويل</span>
          <span className="text-base font-black text-primary">{totalFormatted}</span>
        </div>
      )}
    </div>
  );
};
