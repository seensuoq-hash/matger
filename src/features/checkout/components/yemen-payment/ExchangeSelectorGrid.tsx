import React from "react";
import { Check } from "lucide-react";
import { yemenExchanges } from "@/data/yemenData";

interface ExchangeSelectorGridProps {
  selectedExchange: string | null;
  onSelectExchange: (id: string | null) => void;
}

export const ExchangeSelectorGrid: React.FC<ExchangeSelectorGridProps> = ({
  selectedExchange,
  onSelectExchange,
}) => {
  return (
    <div className="space-y-2">
      <p className="text-xs font-bold text-muted-foreground">اختر شبكة الصرافة المعتمدة:</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        {yemenExchanges.map((ex) => (
          <button
            key={ex.id}
            type="button"
            onClick={() => onSelectExchange(ex.id)}
            className={`bg-background rounded-xl p-3 flex items-center gap-2.5 transition-all ${
              selectedExchange === ex.id
                ? "border-2 border-primary shadow-md ring-2 ring-primary/10"
                : "border border-border hover:border-primary/40"
            }`}
          >
            <span className="text-xl">{ex.logo}</span>
            <span className="text-xs font-bold flex-1 text-right">{ex.name}</span>
            {selectedExchange === ex.id && <Check className="w-3.5 h-3.5 text-primary" />}
          </button>
        ))}
      </div>
    </div>
  );
};
