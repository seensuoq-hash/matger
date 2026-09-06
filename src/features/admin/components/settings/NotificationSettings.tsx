import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Bell, Loader2, Volume2, ShoppingBag, ArrowLeftRight, AlertCircle, RotateCcw, UserPlus, BarChart2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { NotificationSettingsState } from "../../hooks/useAdminSettingsManager";

const items = [
  { key: "newOrder", label: "طلب جديد", desc: "تنبيه فوري عند قيام عميل بإنشاء طلب شراء جديد", icon: ShoppingBag },
  { key: "bankTransfer", label: "تحويل بنكي / صرافة", desc: "إشعار عند قيام العميل برفع إيصال تحويل مالي", icon: ArrowLeftRight },
  { key: "outOfStock", label: "تنبيهات نفاد المخزون", desc: "تنبيه عند وصول كمية قطعة غيار إلى الحد الأدنى أو نفادها", icon: AlertCircle },
  { key: "returnRequest", label: "طلبات الإرجاع والاستبدال", desc: "إشعار عند تقديم طلب إرجاع قطعة من قبل العميل", icon: RotateCcw },
  { key: "newCustomer", label: "تسجيل عميل جديد", desc: "تنبيه عند انضمام عميل أو ورشة أو جهة جديدة", icon: UserPlus },
  { key: "dailySummary", label: "التقرير والملخص اليومي", desc: "ملخص مسائي بالمبيعات وإجمالي الأرباح والطلبات", icon: BarChart2 },
  { key: "sound", label: "صوت التنبيهات", desc: "تشغيل نغمة صوتية عند وصول إشعار جديد في لوحة التحكم", icon: Volume2 },
] as const;

interface Props {
  settings: NotificationSettingsState;
  setSettings: React.Dispatch<React.SetStateAction<NotificationSettingsState>>;
}

export const NotificationSettings = ({ settings, setSettings }: Props) => {
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const handleToggle = async (key: keyof NotificationSettingsState, value: boolean, label: string) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    setSavingKey(key);
    try {
      const { error } = await supabase
        .from("store_settings")
        .upsert(
          { key: "notification_settings", value: updated },
          { onConflict: "key" }
        );
      if (error) throw error;
      toast.success(`تم ${value ? "تفعيل" : "تعطيل"} ${label}`);
    } catch (err: any) {
      toast.error(err?.message || "فشل حفظ إعداد الإشعار");
      setSettings(settings);
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-primary/10 text-primary">
            <Bell className="h-4 w-4" />
          </div>
          <div>
            <CardTitle className="text-sm font-semibold">تفضيلات الإشعارات والتنبيهات</CardTitle>
            <CardDescription className="text-xs">
              تحديد التنبيهات والأحداث التي ترغب في استلام إشعارات فورية عنها
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 px-4 pt-4 pb-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.key}
              className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/40 hover:bg-muted/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-md bg-background border border-border/50 text-muted-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">{item.label}</p>
                  <p className="text-[11px] text-muted-foreground">{item.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {savingKey === item.key && <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />}
                <Switch
                  className="scale-90"
                  checked={!!settings[item.key as keyof NotificationSettingsState]}
                  disabled={savingKey === item.key}
                  onCheckedChange={(v) => handleToggle(item.key as keyof NotificationSettingsState, v, item.label)}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default NotificationSettings;