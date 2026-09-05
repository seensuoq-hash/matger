import { useState } from "react";
import { ChevronDown, ChevronUp, Check, Info } from "lucide-react";
import { currencies } from "@/data/yemenData";
import { useCurrency } from "@/contexts/CurrencyContext";

interface CurrencyConverterSidebarProps {
  exampleAmount: number;
}

export const CurrencyConverterSidebar = ({
  exampleAmount,
}: CurrencyConverterSidebarProps) => {
  const { currency, setCurrencyCode, format } = useCurrency();
  const [showCurrency, setShowCurrency] = useState(false);

  return (
    <div className="md:col-span-4 space-y-4 mb-6 md:mb-0">
      <div className="bg-card rounded-2xl border border-border p-4 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-foreground">العملة المعتمدة للتسوق</h2>
        <button
          onClick={() => setShowCurrency(!showCurrency)}
          className="w-full bg-background rounded-xl p-3 shadow-sm flex items-center justify-between border border-border hover:border-primary/50 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <span className="text-xl">{currency.flag}</span>
            <div className="text-right">
              <p className="text-sm font-bold">{currency.name}</p>
              <p className="text-xs text-muted-foreground">{currency.code}</p>
            </div>
          </div>
          {showCurrency ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </button>

        {showCurrency && (
          <div className="bg-background rounded-xl shadow-sm border border-border overflow-hidden animate-fade-in">
            {currencies.map((c) => (
              <button
                key={c.code}
                onClick={() => {
                  setCurrencyCode(c.code);
                  setShowCurrency(false);
                }}
                className={`w-full px-3.5 py-2.5 flex items-center gap-3 border-b border-border last:border-0 transition-colors hover:bg-muted/40 ${
                  currency.code === c.code ? "bg-primary/5" : ""
                }`}
              >
                <span className="text-lg">{c.flag}</span>
                <div className="flex-1 text-right">
                  <p className="text-xs font-bold">{c.name}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {c.code === "SAR" ? "العملة الأساسية" : `1 ر.س = ${c.rate} ${c.symbol}`}
                  </p>
                </div>
                {currency.code === c.code && <Check className="w-4 h-4 text-primary" />}
              </button>
            ))}
          </div>
        )}

        <div className="bg-primary/5 rounded-xl p-3 border border-primary/20">
          <p className="text-xs text-muted-foreground leading-relaxed flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-primary shrink-0" />
            مثال تسعير لقطعة بقيمة{" "}
            <span className="font-bold text-foreground">{exampleAmount} ر.س</span>:
          </p>
          <p className="text-sm font-black text-primary mt-1 font-mono">
            {format(exampleAmount)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverterSidebar;
