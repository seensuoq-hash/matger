import React from "react";
import { Upload } from "lucide-react";

interface SenderReceiptFormProps {
  senderName: string;
  onSenderNameChange: (name: string) => void;
  senderPhone: string;
  onSenderPhoneChange: (phone: string) => void;
  receiptImage: string | null;
  onReceiptUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const SenderReceiptForm: React.FC<SenderReceiptFormProps> = ({
  senderName,
  onSenderNameChange,
  senderPhone,
  onSenderPhoneChange,
  receiptImage,
  onReceiptUpload,
}) => {
  return (
    <div className="space-y-3 pt-2 animate-fade-in">
      <p className="text-xs font-bold text-muted-foreground">بيانات المُحوِّل لتأكيد الحوالة:</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          value={senderName}
          onChange={(e) => onSenderNameChange(e.target.value)}
          className="w-full h-11 rounded-xl bg-background border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
          placeholder="اسم المُرسل كما في سند التحويل"
        />
        <div className="flex gap-2">
          <div className="flex items-center gap-1 bg-background border border-border rounded-xl px-3 h-11 shrink-0">
            <span className="text-xs">🇾🇪</span>
            <span className="text-xs font-semibold">+967</span>
          </div>
          <input
            value={senderPhone}
            onChange={(e) => onSenderPhoneChange(e.target.value)}
            className="flex-1 h-11 rounded-xl bg-background border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
            placeholder="رقم هاتف المُرسل"
            type="tel"
            maxLength={9}
          />
        </div>
      </div>
      <label className="w-full bg-background border-2 border-dashed border-border rounded-xl p-4 flex items-center gap-3 cursor-pointer hover:border-primary transition-colors">
        {receiptImage ? (
          <img src={receiptImage} alt="إيصال" className="w-14 h-14 object-cover rounded-lg" />
        ) : (
          <Upload className="w-7 h-7 text-muted-foreground" />
        )}
        <span className="text-xs text-muted-foreground flex-1">
          {receiptImage
            ? "تم رفع صورة الإيصال بنجاح ✅ (اضغط للاستبدال)"
            : "رفع صورة سند الإيداع أو الحوالة (اختياري لتسريع التحقق)"}
        </span>
        <input type="file" accept="image/*" className="hidden" onChange={onReceiptUpload} />
      </label>
    </div>
  );
};
