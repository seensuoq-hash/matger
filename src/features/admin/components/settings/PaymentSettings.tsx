import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, CreditCard } from "lucide-react";
import { toast } from "sonner";

const methods = [
  { key: "cod", label: "كاش عند الاستلام", desc: "الدفع نقداً عند التسليم", icon: "💵" },
  { key: "exchange", label: "تحويل صرافة", desc: "التحويل عبر الصرافات", icon: "🏦" },
  { key: "exchangeAccount", label: "حساب صرافة", desc: "تحويل مباشر لحساب المتجر", icon: "💳" },
  { key: "deferred", label: "دفع آجل", desc: "للجملة والحكومي", icon: "📋" },
] as const;

interface Props {
  settings: Record<string, any>;
  setSettings: React.Dispatch<React.SetStateAction<any>>;
}

const PaymentSettings = ({ settings, setSettings }: Props) => (
  <div className="space-y-4">
    <Card>
      <CardHeader className="pb-2 px-4 pt-4"><CardTitle className="text-xs font-semibold flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5" /> طرق الدفع</CardTitle></CardHeader>
      <CardContent className="space-y-2 px-4 pb-4">
        {methods.map(m => (
          <div key={m.key} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50">
            <div className="flex items-center gap-2"><span className="text-sm">{m.icon}</span><div><p className="text-xs font-medium text-foreground">{m.label}</p><p className="text-[10px] text-muted-foreground">{m.desc}</p></div></div>
            <Switch className="scale-90" checked={settings[m.key]} onCheckedChange={v => { setSettings((s: any) => ({ ...s, [m.key]: v })); toast.success(`تم ${v ? "تفعيل" : "تعطيل"} ${m.label}`); }} />
          </div>
        ))}
      </CardContent>
    </Card>
    <Card>
      <CardHeader className="pb-2 px-4 pt-4"><CardTitle className="text-xs font-semibold">إعدادات إضافية</CardTitle></CardHeader>
      <CardContent className="space-y-2.5 px-4 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1"><Label className="text-[11px]">مهلة تأكيد التحويل (ساعات)</Label><Input type="number" className="h-8 text-xs" value={settings.confirmTimeout} onChange={e => setSettings((s: any) => ({ ...s, confirmTimeout: e.target.value }))} /></div>
          <div className="space-y-1"><Label className="text-[11px]">العملة</Label>
            <Select value={settings.defaultCurrency} onValueChange={v => setSettings((s: any) => ({ ...s, defaultCurrency: v }))}><SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="SAR">ريال سعودي</SelectItem><SelectItem value="YER">ريال يمني</SelectItem></SelectContent></Select>
          </div>
        </div>
        <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={() => toast.success("تم حفظ إعدادات الدفع")}><Save className="h-3 w-3" /> حفظ</Button>
      </CardContent>
    </Card>
  </div>
);

export default PaymentSettings;
