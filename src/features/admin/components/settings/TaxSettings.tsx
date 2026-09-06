import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Receipt, Save, Loader2, Info } from "lucide-react";
import { useState } from "react";
import type { TaxSettingsState } from "../../hooks/useAdminSettingsManager";

interface Props {
  settings: TaxSettingsState;
  setSettings: React.Dispatch<React.SetStateAction<TaxSettingsState>>;
  onSave: (settings: TaxSettingsState) => Promise<boolean>;
}

export const TaxSettings = ({ settings, setSettings, onSave }: Props) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(settings);
    setIsSaving(false);
  };

  const updateField = <K extends keyof TaxSettingsState>(key: K, value: TaxSettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                <Receipt className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold">إعدادات الضرائب والفوترة</CardTitle>
                <CardDescription className="text-xs">
                  إدارة ضريبة القيمة المضافة وإعدادات ظهورها على الفواتير
                </CardDescription>
              </div>
            </div>
            <Button size="sm" type="submit" disabled={isSaving} className="gap-1.5 h-8 text-xs font-medium">
              {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              حفظ الضرائب
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 px-4 pt-4 pb-4">
          {/* Active tax switch */}
          <div className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/40 hover:bg-muted/60 transition-colors">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-foreground">تفعيل نظام الضريبة</p>
              <p className="text-[11px] text-muted-foreground">تطبيق احتساب الضريبة على طلبات المتجر</p>
            </div>
            <Switch
              className="scale-95"
              checked={settings.enabled}
              onCheckedChange={(v) => updateField("enabled", v)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">نسبة الضريبة (%)</Label>
              <Input
                type="number"
                step="0.1"
                min="0"
                max="100"
                disabled={!settings.enabled}
                className="h-8 text-xs"
                value={settings.rate}
                onChange={(e) => updateField("rate", e.target.value)}
                placeholder="مثال: 15"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">الرقم الضريبي للمنشأة</Label>
              <Input
                disabled={!settings.enabled}
                className="h-8 text-xs font-mono"
                dir="ltr"
                value={settings.taxNumber}
                onChange={(e) => updateField("taxNumber", e.target.value)}
                placeholder="مثال: 300123456789003"
              />
            </div>
          </div>

          {/* Additional switches */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/30">
              <div className="space-y-0.5">
                <p className="text-xs font-medium text-foreground">الأسعار في المتجر شاملة الضريبة</p>
                <p className="text-[11px] text-muted-foreground">
                  عرض سعر القطعة للعميل النهائي مع الضريبة دون إضافة مبلغ إضافي عند الدفع
                </p>
              </div>
              <Switch
                className="scale-90"
                disabled={!settings.enabled}
                checked={settings.inclusive}
                onCheckedChange={(v) => updateField("inclusive", v)}
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/30">
              <div className="space-y-0.5">
                <p className="text-xs font-medium text-foreground">طباعة تفاصيل الضريبة في الفاتورة</p>
                <p className="text-[11px] text-muted-foreground">
                  إظهار خانة الرقم الضريبي ومبلغ الضريبة المنفصل في فواتير الطباعة
                </p>
              </div>
              <Switch
                className="scale-90"
                disabled={!settings.enabled}
                checked={settings.showTaxOnInvoice}
                onCheckedChange={(v) => updateField("showTaxOnInvoice", v)}
              />
            </div>
          </div>

          <div className="flex items-start gap-2 p-2.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[11px] border border-amber-500/20">
            <Info className="h-4 w-4 shrink-0 mt-0.5" />
            <p>
              عند تفعيل خيار &quot;الأسعار شاملة الضريبة&quot;، سيتم احتساب قيمة الضريبة كجزء مدمج من سعر المنتج في التقارير المحاسبية تلقائياً.
            </p>
          </div>
        </CardContent>
      </Card>
    </form>
  );
};

export default TaxSettings;
