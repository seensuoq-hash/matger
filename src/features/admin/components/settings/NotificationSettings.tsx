import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Bell, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const items = [
  { key: "newOrder", label: "طلب جديد", desc: "إشعار عند استلام طلب جديد" },
  { key: "bankTransfer", label: "تحويل بنكي", desc: "إشعار عند رفع إيصال تحويل" },
  { key: "outOfStock", label: "نفاد المخزون", desc: "تنبيه عند نفاد مخزون منتج" },
  { key: "returnRequest", label: "طلب إرجاع", desc: "إشعار عند طلب إرجاع جديد" },
  { key: "newCustomer", label: "عميل جديد", desc: "تنبيه عند تسجيل عميل جديد" },
  { key: "dailySummary", label: "ملخص يومي", desc: "ملخص يومي بأداء المتجر" },
  { key: "sound", label: "صوت الإشعارات", desc: "تشغيل صوت عند إشعار جديد" },
] as const;

interface Props {
  settings: Record<string, boolean>;
  setSettings: React.Dispatch<React.SetStateAction<any>>;
}

const NotificationSettings = ({ settings, setSettings }: Props) => {
  const [savingKey, setSavingKey] = useState<string | null>(null);

  return (
    <Card>
      <CardHeader className="pb-2 px-4 pt-4">
        <CardTitle className="text-xs font-semibold flex items-center gap-1.5">
          <Bell className="h-3.5 w-3.5" /> الإشعارات
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 px-4 pb-4">
        {items.map((item) => (
          <div key={item.key} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50">
            <div>
              <p className="text-xs font-medium text-foreground">{item.label}</p>
              <p className="text-[10px] text-muted-foreground">{item.desc}</p>
            </div>
            <div className="flex items-center gap-1.5">
              {savingKey === item.key && <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />}
              <Switch
                className="scale-90"
                checked={!!settings[item.key]}
                disabled={savingKey === item.key}
                onCheckedChange={async (v) => {
                  const updated = { ...settings, [item.key]: v };
                  setSettings(updated);
                  setSavingKey(item.key);
                  try {
                    const { error } = await supabase
                      .from("store_settings")
                      .upsert(
                        { key: "notification_settings", value: updated },
                        { onConflict: "key" }
                      );
                    if (error) throw error;
                    toast.success(`تم ${v ? "تفعيل" : "تعطيل"} ${item.label}`);
                  } catch (err) {
                    const message = err instanceof Error ? err.message : "فشل الحفظ";
                    toast.error(message);
                    // Revert the change
                    setSettings(settings);
                  } finally {
                    setSavingKey(null);
                  }
                }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default NotificationSettings;