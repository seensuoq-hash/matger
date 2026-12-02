import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Truck, Check, ChevronLeft, Info } from "lucide-react";
import { currencies } from "@/data/yemenData";

interface AddressItem {
  id: string;
  name: string;
  city: string;
  detail: string;
  phone: string;
  isDefault: boolean;
}

interface DeliveryZone {
  city: string;
  fee: number;
  freeAbove: number;
  estimatedDays?: string;
}

interface CheckoutAddressStepProps {
  currency: {
    code: string;
    name: string;
    symbol: string;
    flag: string;
  };
  setCurrencyCode: (code: any) => void;
  addresses: AddressItem[];
  selectedAddress: string;
  setSelectedAddress: (id: string) => void;
  selectedAddr?: AddressItem;
  zone?: DeliveryZone;
  deliveryFee: number;
  subtotal: number;
  format: (amount: number) => string;
}

export const CheckoutAddressStep: React.FC<CheckoutAddressStepProps> = ({
  currency,
  setCurrencyCode,
  addresses,
  selectedAddress,
  setSelectedAddress,
  selectedAddr,
  zone,
  deliveryFee,
  subtotal,
  format,
}) => {
  const navigate = useNavigate();
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);

  return (
    <section className="animate-fade-in-up space-y-3.5 md:space-y-5">
      <button
        onClick={() => setShowCurrencyPicker(!showCurrencyPicker)}
        className="w-full bg-card rounded-xl p-3 md:p-4 shadow-sm flex items-center justify-between border border-border hover:border-primary/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl md:text-2xl">{currency.flag}</span>
          <div className="text-right">
            <span className="text-sm font-bold block">
              {currency.name} ({currency.code})
            </span>
            <span className="text-xs text-muted-foreground">عملة الدفع المختارة</span>
          </div>
        </div>
        <span className="text-xs text-primary font-bold px-3 py-1.5 bg-primary/10 rounded-lg">
          تغيير العملة
        </span>
      </button>

      {showCurrencyPicker && (
        <div className="bg-card rounded-xl p-3 md:p-4 border border-border space-y-2">
          <p className="text-xs font-bold text-muted-foreground mb-2">اختر العملة:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {currencies.map((c) => (
              <button
                key={c.code}
                onClick={() => {
                  setCurrencyCode(c.code);
                  setShowCurrencyPicker(false);
                }}
                className={`p-2.5 rounded-lg border text-xs font-bold flex items-center gap-2 ${
                  currency.code === c.code
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/40"
                }`}
              >
                <span>{c.flag}</span> <span>{c.code}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-card rounded-2xl border border-border p-3.5 md:p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" /> عنوان التوصيل
          </h2>
          <button
            onClick={() => navigate("/addresses")}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
          >
            إدارة العناوين <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {addresses.map((addr) => (
            <button
              key={addr.id}
              onClick={() => setSelectedAddress(addr.id)}
              className={`p-3 md:p-4 rounded-xl border text-right transition-all ${
                selectedAddress === addr.id
                  ? "border-2 border-primary bg-primary/5 shadow-sm"
                  : "border-border hover:border-primary/40"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-sm text-foreground">{addr.name}</span>
                {selectedAddress === addr.id && <Check className="w-4 h-4 text-primary" />}
              </div>
              <p className="text-xs text-muted-foreground">
                {addr.city}، {addr.detail}
              </p>
              <p className="text-xs text-muted-foreground font-mono mt-1">{addr.phone}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border p-3.5 md:p-5 shadow-sm space-y-3">
        <h2 className="text-base font-bold flex items-center gap-2">
          <Truck className="w-5 h-5 text-primary" /> خيارات الشحن والتوصيل
        </h2>
        <div className="bg-muted/40 rounded-xl p-3 md:p-4 border border-primary/20">
          <div className="flex items-center justify-between mb-1">
            <div>
              <p className="text-sm font-bold">شحن سريع إلى {selectedAddr?.city || "مدينتك"}</p>
              <p className="text-xs text-muted-foreground">
                التوصيل المقدر خلال {zone?.estimatedDays || "2-4"} أيام عمل
              </p>
            </div>
            <span className="text-base font-black text-primary">
              {deliveryFee === 0 ? "مجاني 🎉" : format(deliveryFee)}
            </span>
          </div>
          {zone && subtotal < zone.freeAbove && (
            <p className="text-xs text-primary mt-2 flex items-center gap-1.5 font-medium">
              <Info className="w-3.5 h-3.5" /> أضف {format(zone.freeAbove - subtotal)} إضافية للحصول
              على شحن مجاني!
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default CheckoutAddressStep;
