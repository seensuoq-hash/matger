import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Truck, Save, Loader2, MapPin, Clock, DollarSign } from "lucide-react";
import { useState } from "react";
import type { ShippingSettingsState } from "../../hooks/useAdminSettingsManager";

interface Props {
  settings: ShippingSettingsState;
  setSettings: React.Dispatch<React.SetStateAction<ShippingSettingsState>>;
  onSave: (settings: ShippingSettingsState) => Promise<boolean>;
}

export const ShippingSettings = ({ settings, setSettings, onSave }: Props) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(settings);
    setIsSaving(false);
  };

  const updateField = <K extends keyof ShippingSettingsState>(key: K, value: ShippingSettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                <Truck className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold">إعدادات الشحن والتوصيل الافتراضية</CardTitle>
                <CardDescription className="text-xs">
                  تحديد رسوم الشحن ومهل التسليم وخيارات الاستلام من الفروع
                </CardDescription>
              </div>
            </div>
            <Button size="sm" type="submit" disabled={isSaving} className="gap-1.5 h-8 text-xs font-medium">
              {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              حفظ الشحن
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 px-4 pt-4 pb-4">
          {/* Pricing grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
                تكلفة الشحن القياسية (ر.س)
              </Label>
              <Input
                type="number"
                min="0"
                className="h-8 text-xs"
                value={settings.standardRate}
                onChange={(e) => updateField("standardRate", Number(e.target.value))}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
                حد الشحن المجاني (ر.س)
              </Label>
              <Input
                type="number"
                min="0"
                className="h-8 text-xs"
                value={settings.freeShippingThreshold}
                onChange={(e) => updateField("freeShippingThreshold", Number(e.target.value))}
                placeholder="0 لتعطيل الشحن المجاني"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                مدة التوصيل التقديرية
              </Label>
              <Input
                className="h-8 text-xs"
                value={settings.estimatedDeliveryTime}
                onChange={(e) => updateField("estimatedDeliveryTime", e.target.value)}
                placeholder="مثال: 24 - 48 ساعة"
              />
            </div>
          </div>

          {/* Remote areas extra fee */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">رسوم التوصيل الإضافية للمناطق النائية (ر.س)</Label>
              <Input
                type="number"
                min="0"
                className="h-8 text-xs"
                value={settings.remoteAreasFee}
                onChange={(e) => updateField("remoteAreasFee", Number(e.target.value))}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium">ملاحظات وتعليمات الشحن</Label>
              <Input
                className="h-8 text-xs"
                value={settings.deliveryNotes}
                onChange={(e) => updateField("deliveryNotes", e.target.value)}
                placeholder="تنبيهات تظهر للمشتري عند اختيار التوصيل"
              />
            </div>
          </div>

          {/* Branch pickup toggle */}
          <div className="space-y-3 pt-2 border-t border-border/50">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/40">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  إتاحة الاستلام المباشر من الفرع
                </p>
                <p className="text-[11px] text-muted-foreground">
                  السماح للعميل باختيار استلام قطع الغيار من المستودع أو الفرع مجاناً
                </p>
              </div>
              <Switch
                className="scale-95"
                checked={settings.allowBranchPickup}
                onCheckedChange={(v) => updateField("allowBranchPickup", v)}
              />
            </div>

            {settings.allowBranchPickup && (
              <div className="space-y-1.5 pr-2">
                <Label className="text-xs font-medium">عنوان الفرع أو المستودع للاستلام</Label>
                <Textarea
                  className="text-xs min-h-[60px] bg-background"
                  rows={2}
                  value={settings.branchPickupAddress}
                  onChange={(e) => updateField("branchPickupAddress", e.target.value)}
                  placeholder="حدد موقع المستودع بالتفصيل مع ساعات عمل الاستلام..."
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </form>
  );
};

export default ShippingSettings;
