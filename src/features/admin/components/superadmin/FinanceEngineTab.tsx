import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DollarSign, RefreshCw } from "lucide-react";

interface FinanceEngineTabProps {
  exchangeRates: any[];
  onUpdateRate: (id: string, code: string, rate: number) => void;
}

export const FinanceEngineTab: React.FC<FinanceEngineTabProps> = ({
  exchangeRates,
  onUpdateRate,
}) => {
  const [simSarAmount, setSimSarAmount] = useState<number>(100);

  return (
    <div className="grid md:grid-cols-12 gap-4">
      <div className="md:col-span-7">
        <Card className="rounded-2xl border-border/80 shadow-sm">
          <CardHeader className="pb-3 border-b border-border/60">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-amber-500" />
              أسعار الصرف الحية في سوبابيس (Exchange Rates)
            </CardTitle>
            <CardDescription className="text-xs">
              العملة المرجعية للنظام هي الريال السعودي (SAR = 1.00). يتم احتساب أسعار باقي العملات تلقائياً بناءً على هذه الجداول.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-3">
              {(exchangeRates || []).map((rate: any) => (
                <div
                  key={rate.id}
                  className="p-4 bg-muted/40 rounded-xl border border-border/70 flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-sm text-foreground flex items-center gap-2">
                      <span>{rate.currency_name}</span>
                      <span className="font-mono text-xs text-primary">({rate.currency_code})</span>
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      1 ر.س = {Number(rate.rate_to_sar).toFixed(4)} {rate.currency_code}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      step="0.01"
                      defaultValue={rate.rate_to_sar}
                      onBlur={(e) => {
                        const val = parseFloat(e.target.value);
                        if (isNaN(val) || val <= 0) return;
                        if (val !== Number(rate.rate_to_sar)) {
                          onUpdateRate(rate.id, rate.currency_code, val);
                        }
                      }}
                      className="w-28 h-9 text-xs font-mono rounded-xl text-left"
                    />
                    <span className="text-xs text-muted-foreground font-mono">{rate.currency_code}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Converter Simulation */}
      <div className="md:col-span-5">
        <Card className="rounded-2xl border-border/80 shadow-sm bg-card">
          <CardHeader className="pb-3 border-b border-border/60">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-primary" />
              محاكي تسعير القطع السريع
            </CardTitle>
            <CardDescription className="text-xs">
              معاينة القيمة التي تظهر للمشتري في اليمن حسب أسعار الصرف الحية
            </CardDescription>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground">سعر القطعة بالريال السعودي (SAR)</label>
              <Input
                type="number"
                value={simSarAmount}
                onChange={(e) => setSimSarAmount(Math.max(0, Number(e.target.value)))}
                className="h-10 text-sm font-mono rounded-xl"
              />
            </div>

            <div className="p-4 bg-muted/40 rounded-xl border border-border/60 space-y-2.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">القيمة بالريال السعودي:</span>
                <span className="font-mono font-bold text-foreground">{simSarAmount.toFixed(2)} SAR</span>
              </div>

              {(exchangeRates || []).map((r: any) => {
                const converted = simSarAmount * Number(r.rate_to_sar);
                return (
                  <div key={r.id} className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">{r.currency_name}:</span>
                    <span className="font-mono font-bold text-primary">
                      {converted.toLocaleString(undefined, { maximumFractionDigits: 2 })} {r.currency_code}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FinanceEngineTab;
