import React from "react";
import { ChevronLeft } from "lucide-react";
import { customerTypes, CustomerType } from "@/data/yemenData";

interface CustomerTypeSelectionProps {
  onSelectType: (type: CustomerType) => void;
}

export const CustomerTypeSelection: React.FC<CustomerTypeSelectionProps> = ({ onSelectType }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <p className="text-sm text-muted-foreground hidden md:block">
        اختر باقة الحساب التي تصف نشاطك بدقة للبدء:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {customerTypes.map((ct) => (
          <button
            key={ct.type}
            onClick={() => onSelectType(ct.type)}
            className="bg-card rounded-2xl p-6 text-right transition-all border border-border hover:border-primary/50 hover:shadow-md active:scale-[0.98] animate-fade-in-up flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{ct.icon}</span>
                  <div>
                    <p className="text-base font-bold text-foreground">{ct.label}</p>
                    <p className="text-xs text-muted-foreground">{ct.description}</p>
                  </div>
                </div>
                <ChevronLeft className="w-5 h-5 text-muted-foreground" />
              </div>
              {ct.discountPercent > 0 && (
                <div className="bg-success/10 text-success text-xs font-bold px-3 py-1 rounded-lg inline-block mb-3">
                  خصم دائم {ct.discountPercent}% على كل الطلبات
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border mt-3">
              {ct.benefits.map((b) => (
                <span
                  key={b}
                  className="text-xs bg-muted text-foreground/80 px-2.5 py-1 rounded-md font-medium"
                >
                  {b}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CustomerTypeSelection;
