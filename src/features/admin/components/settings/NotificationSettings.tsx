import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Bell } from "lucide-react";
import { toast } from "sonner";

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

const NotificationSettings = ({ settings, setSettings }: Props) => (
  <Card>
    <CardHeader className="pb-2 px-4 pt-4"><CardTitle className="text-xs font-semibold flex items-center gap-1.5"><Bell className="h-3.5 w-3.5" /> الإشعارات</CardTitle></CardHeader>
    <CardContent className="space-y-2 px-4 pb-4">
      {items.map(item => (
        <div key={item.key} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50">
          <div><p className="text-xs font-medium text-foreground">{item.label}</p><p className="text-[10px] text-muted-foreground">{item.desc}</p></div>
          <Switch className="scale-90" checked={settings[item.key]} onCheckedChange={v => { setSettings((s: any) => ({ ...s, [item.key]: v })); toast.success(`تم ${v ? "تفعيل" : "تعطيل"} ${item.label}`); }} />
        </div>
      ))}
    </CardContent>
  </Card>
);

export default NotificationSettings;
