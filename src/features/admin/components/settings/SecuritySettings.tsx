import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Save, Shield, FileText } from "lucide-react";
import { toast } from "sonner";

const secItems = [
  { key: "autoLogout", label: "خروج تلقائي", desc: "بعد 30 دقيقة من عدم النشاط" },
  { key: "loginNotify", label: "إشعار دخول جديد", desc: "إشعار عند دخول من جهاز جديد" },
  { key: "blockFailed", label: "حظر المحاولات الفاشلة", desc: "حظر بعد 5 محاولات فاشلة" },
] as const;

interface Props {
  securitySettings: Record<string, boolean>;
  setSecuritySettings: React.Dispatch<React.SetStateAction<any>>;
  taxSettings: Record<string, any>;
  setTaxSettings: React.Dispatch<React.SetStateAction<any>>;
  policies: Record<string, string>;
  setPolicies: React.Dispatch<React.SetStateAction<any>>;
}

const SecuritySettings = ({ securitySettings, setSecuritySettings, taxSettings, setTaxSettings, policies, setPolicies }: Props) => (
  <div className="space-y-4">
    {/* Security */}
    <Card>
      <CardHeader className="pb-2 px-4 pt-4"><CardTitle className="text-xs font-semibold flex items-center gap-1.5"><Shield className="h-3.5 w-3.5" /> الأمان</CardTitle></CardHeader>
      <CardContent className="space-y-3 px-4 pb-4">
        <div className="space-y-1"><Label className="text-[11px]">كلمة المرور الحالية</Label><Input type="password" className="h-8 text-xs" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1"><Label className="text-[11px]">كلمة المرور الجديدة</Label><Input type="password" className="h-8 text-xs" /></div>
          <div className="space-y-1"><Label className="text-[11px]">تأكيد كلمة المرور</Label><Input type="password" className="h-8 text-xs" /></div>
        </div>
        <Button size="sm" variant="outline" className="gap-1 h-7 text-[11px]" onClick={() => toast.info("سيتم تفعيل هذه الميزة مع ربط نظام المصادقة")}><Save className="h-3 w-3" /> تغيير كلمة المرور</Button>
        <div className="space-y-2 mt-2">
          {secItems.map(item => (
            <div key={item.key} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50">
              <div><p className="text-xs font-medium text-foreground">{item.label}</p><p className="text-[10px] text-muted-foreground">{item.desc}</p></div>
              <Switch className="scale-90" checked={securitySettings[item.key]} onCheckedChange={v => { setSecuritySettings((s: any) => ({ ...s, [item.key]: v })); toast.success(`تم ${v ? "تفعيل" : "تعطيل"} ${item.label}`); }} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>

    {/* Tax */}
    <Card>
      <CardHeader className="pb-2 px-4 pt-4"><CardTitle className="text-xs font-semibold">🧾 الضرائب</CardTitle></CardHeader>
      <CardContent className="space-y-3 px-4 pb-4">
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50">
          <div><p className="text-xs font-medium text-foreground">تفعيل الضريبة</p></div>
          <Switch className="scale-90" checked={taxSettings.enabled} onCheckedChange={v => setTaxSettings((s: any) => ({ ...s, enabled: v }))} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1"><Label className="text-[11px]">نسبة الضريبة (%)</Label><Input type="number" className="h-8 text-xs" value={taxSettings.rate} onChange={e => setTaxSettings((s: any) => ({ ...s, rate: e.target.value }))} /></div>
          <div className="space-y-1"><Label className="text-[11px]">الرقم الضريبي</Label><Input className="h-8 text-xs" dir="ltr" value={taxSettings.taxNumber} onChange={e => setTaxSettings((s: any) => ({ ...s, taxNumber: e.target.value }))} /></div>
        </div>
        <div className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50">
          <div><p className="text-xs font-medium text-foreground">أسعار شاملة الضريبة</p></div>
          <Switch className="scale-90" checked={taxSettings.inclusive} onCheckedChange={v => setTaxSettings((s: any) => ({ ...s, inclusive: v }))} />
        </div>
        <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={() => toast.success("تم حفظ الضرائب")}><Save className="h-3 w-3" /> حفظ</Button>
      </CardContent>
    </Card>

    {/* Policies */}
    <Card>
      <CardHeader className="pb-2 px-4 pt-4"><CardTitle className="text-xs font-semibold flex items-center gap-1.5"><FileText className="h-3.5 w-3.5" /> السياسات</CardTitle></CardHeader>
      <CardContent className="space-y-3 px-4 pb-4">
        {([["returns", "الإرجاع والاستبدال"], ["warranty", "الضمان"], ["wholesale", "شروط الجملة"], ["government", "الجهات الحكومية"]] as const).map(([key, label]) => (
          <div key={key} className="space-y-1"><Label className="text-[11px]">{label}</Label><Textarea value={policies[key]} onChange={e => setPolicies((p: any) => ({ ...p, [key]: e.target.value }))} className="text-xs min-h-[56px]" rows={2} /></div>
        ))}
        <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={() => toast.success("تم حفظ السياسات")}><Save className="h-3 w-3" /> حفظ</Button>
      </CardContent>
    </Card>
  </div>
);

export default SecuritySettings;
