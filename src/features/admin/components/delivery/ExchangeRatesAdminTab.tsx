import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit, Save } from "lucide-react";

interface ExchangeRatesAdminTabProps {
  currencies: any[];
  editRates: boolean;
  rateValues: Record<string, string>;
  onRateValueChange: (code: string, val: string) => void;
  onStartEdit: () => void;
  onSaveRates: () => void;
  savingRates: boolean;
}

export const ExchangeRatesAdminTab: React.FC<ExchangeRatesAdminTabProps> = ({
  currencies,
  editRates,
  rateValues,
  onRateValueChange,
  onStartEdit,
  onSaveRates,
  savingRates,
}) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-3 pt-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-[11px] font-semibold">أسعار الصرف</CardTitle>
          <Button
            size="sm"
            variant="outline"
            className="text-[10px] h-6 gap-1"
            onClick={() => (editRates ? onSaveRates() : onStartEdit())}
            disabled={savingRates}
          >
            {editRates ? (
              <>
                <Save className="h-3 w-3" />
                {savingRates ? "جاري الحفظ..." : "حفظ"}
              </>
            ) : (
              <>
                <Edit className="h-3 w-3" />
                تعديل
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 px-3 pb-3">
        {currencies.map((curr) => (
          <div key={curr.code} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
            <span className="text-lg">{curr.flag}</span>
            <div className="flex-1">
              <p className="text-xs font-medium text-foreground">{curr.name}</p>
              <p className="text-[10px] text-muted-foreground">{curr.code}</p>
            </div>
            {editRates && curr.code !== "SAR" ? (
              <Input
                type="number"
                step="0.01"
                value={rateValues[curr.code] || ""}
                onChange={(e) => onRateValueChange(curr.code, e.target.value)}
                className="w-24 h-7 text-xs text-left"
                dir="ltr"
              />
            ) : (
              <div className="text-left">
                <p className="text-xs font-bold text-foreground">
                  {Number(curr.rate ?? 1).toFixed(4)}
                </p>
                <p className="text-[9px] text-muted-foreground">مقابل 1 ر.س</p>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default ExchangeRatesAdminTab;
