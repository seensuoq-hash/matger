import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, Save, Loader2, DollarSign, Clock } from "lucide-react";
import { useState } from "react";
import type { PaymentSettingsState } from "../../hooks/useAdminSettingsManager";
import { ExchangeAccountsCard } from "./ExchangeAccountsCard";

const methods = [
  { key: "cod", label: "كاش عند الاستلام (COD)", desc: "سداد قيمة الطلب نقداً عند تسليم القطع للعميل", icon: "💵" },
  { key: "exchange", label: "حوالة عبر شبكات الصرافة", desc: "تحويل الحوالة باسم المستلم المعتمد ورفع صورة السند", icon: "🏦" },
  { key: "exchangeAccount", label: "إيداع بحساب صرافة مباشر", desc: "إيداع مباشر لحساب المتجر (الكريمي، النجم، التضامن...)", icon: "💳" },
  { key: "deferred", label: "دفع آجل وتسهيلات", desc: "متاح فقط لعملاء الجملة والورش والجهات الحكومية المعتمدة", icon: "📋" },
] as const;

interface Props {
  settings: PaymentSettingsState;
  setSettings: React.Dispatch<React.SetStateAction<PaymentSettingsState>>;
  onSave: (settings: PaymentSettingsState) => Promise<boolean>;
}

export const PaymentSettings = ({ settings, setSettings, onSave }: Props) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(settings);
    setIsSaving(false);
  };

  const updateField = <K extends keyof PaymentSettingsState>(key: K, value: PaymentSettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Payment methods toggles */}
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                <CreditCard className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold">بوابات وطرق الدفع النشطة</CardTitle>
                <CardDescription className="text-xs">
                  تحديد الطرق المتاحة للعملاء عند إتمام طلب الشراء
                </CardDescription>
              </div>
            </div>
            <Button size="sm" type="submit" disabled={isSaving} className="gap-1.5 h-8 text-xs font-medium">
              {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              حفظ الإعدادات
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-2.5 px-4 pt-4 pb-4">
          {methods.map((m) => (
            <div
              key={m.key}
              className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/40 hover:bg-muted/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-base p-1 rounded-md bg-background border border-border/60">{m.icon}</span>
                <div>
                  <p className="text-xs font-medium text-foreground">{m.label}</p>
                  <p className="text-[11px] text-muted-foreground">{m.desc}</p>
                </div>
              </div>
              <Switch
                className="scale-90"
                checked={!!settings[m.key]}
                onCheckedChange={(v) => updateField(m.key, v)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Currency & Timeout */}
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <CardTitle className="text-sm font-semibold">العملات ومواعيد التأكيد</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3.5 px-4 pt-4 pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                مهلة رفع إيصال التحويل (ساعات)
              </Label>
              <Input
                type="number"
                min="1"
                className="h-8 text-xs"
                value={settings.confirmTimeout}
                onChange={(e) => updateField("confirmTimeout", e.target.value)}
              />
              <p className="text-[10px] text-muted-foreground">يتم إلغاء الطلب تلقائياً بعد انقضاء المهلة في حال عدم تأكيد السداد</p>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
                العملة الافتراضية لعرض الأسعار
              </Label>
              <Select
                value={settings.defaultCurrency}
                onValueChange={(v: "SAR" | "YER" | "USD") => updateField("defaultCurrency", v)}
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                  <SelectItem value="YER">ريال يمني (YER)</SelectItem>
                  <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-[10px] text-muted-foreground">العملة الأساسية لتقييم المنتجات وتسعيرها في النظام</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <ExchangeAccountsCard settings={settings} setSettings={setSettings} />
    </form>
  );
};

export default PaymentSettings;
