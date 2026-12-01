import React from "react";
import { MapPin, Trash2, Truck, Check } from "lucide-react";
import { deliveryZones } from "@/data/yemenData";

export interface Address {
  id: string;
  name: string;
  city: string;
  detail: string;
  phone: string;
  isDefault: boolean;
}

interface AddressCardProps {
  addr: Address;
  onSetDefault: (id: string) => void;
  onRemove: (id: string) => void;
  formatCurrency: (amount: number) => string;
}

export const AddressCard: React.FC<AddressCardProps> = ({
  addr,
  onSetDefault,
  onRemove,
  formatCurrency,
}) => {
  const z = deliveryZones.find((dz) => dz.city === addr.city);

  return (
    <div
      className={`bg-card rounded-2xl p-5 shadow-sm transition-all hover:shadow-md border ${
        addr.isDefault ? "border-2 border-primary ring-2 ring-primary/10" : "border-border"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <MapPin className="w-4 h-4" />
          </div>
          <span className="font-bold text-foreground text-sm">{addr.name}</span>
          {addr.isDefault && (
            <span className="text-[10px] font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
              افتراضي
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onRemove(addr.id)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            title="حذف"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      <p className="text-sm font-semibold text-foreground mb-1">
        {addr.city}، {addr.detail}
      </p>
      <p className="text-xs text-muted-foreground mb-3"><bdi dir="ltr">+967 {addr.phone}</bdi></p>
      {z && (
        <div className="flex items-center gap-2 mb-3 bg-muted/50 rounded-xl px-3 py-2 text-xs text-muted-foreground">
          <Truck className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>
            توصيل: {z.estimatedDays} أيام • {formatCurrency(z.fee)} (مجاني فوق {formatCurrency(z.freeAbove)})
          </span>
        </div>
      )}
      <div className="pt-2 border-t border-border flex items-center justify-between">
        {!addr.isDefault ? (
          <button
            onClick={() => onSetDefault(addr.id)}
            className="text-xs text-primary hover:underline font-bold flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" /> تعيين كعنوان أساسي
          </button>
        ) : (
          <span className="text-xs text-muted-foreground">العنوان المعتمد للطلبات</span>
        )}
      </div>
    </div>
  );
};

export default AddressCard;
