import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Store, Globe, Smartphone, Mail, MapPin, Clock } from "lucide-react";
import { toast } from "sonner";

interface StoreInfo {
  name: string; shortName: string; phone: string; whatsapp: string;
  email: string; city: string; address: string; description: string;
  hours: string; language: string;
}

interface Props {
  storeInfo: StoreInfo;
  setStoreInfo: React.Dispatch<React.SetStateAction<StoreInfo>>;
  socials: Record<string, string>;
  setSocials: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

const StoreSettings = ({ storeInfo, setStoreInfo, socials, setSocials }: Props) => {
  const handleSave = (section: string) => toast.success(`تم حفظ ${section} بنجاح`);
  const upd = (key: string, val: string) => setStoreInfo(s => ({ ...s, [key]: val }));

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-2 px-4 pt-4"><CardTitle className="text-xs font-semibold flex items-center gap-1.5"><Store className="h-3.5 w-3.5" /> معلومات المتجر</CardTitle></CardHeader>
        <CardContent className="space-y-3 px-4 pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1"><Label className="text-[11px]">اسم المتجر</Label><Input className="h-8 text-xs" value={storeInfo.name} onChange={e => upd("name", e.target.value)} /></div>
            <div className="space-y-1"><Label className="text-[11px]">الاسم المختصر</Label><Input className="h-8 text-xs" value={storeInfo.shortName} onChange={e => upd("shortName", e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1"><Label className="text-[11px] flex items-center gap-1"><Smartphone className="h-2.5 w-2.5" /> الهاتف</Label><Input className="h-8 text-xs" value={storeInfo.phone} onChange={e => upd("phone", e.target.value)} dir="ltr" /></div>
            <div className="space-y-1"><Label className="text-[11px] flex items-center gap-1"><Smartphone className="h-2.5 w-2.5" /> واتساب</Label><Input className="h-8 text-xs" value={storeInfo.whatsapp} onChange={e => upd("whatsapp", e.target.value)} dir="ltr" /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1"><Label className="text-[11px] flex items-center gap-1"><Mail className="h-2.5 w-2.5" /> البريد</Label><Input className="h-8 text-xs" value={storeInfo.email} onChange={e => upd("email", e.target.value)} dir="ltr" /></div>
            <div className="space-y-1"><Label className="text-[11px] flex items-center gap-1"><MapPin className="h-2.5 w-2.5" /> المدينة</Label><Input className="h-8 text-xs" value={storeInfo.city} onChange={e => upd("city", e.target.value)} /></div>
          </div>
          <div className="space-y-1"><Label className="text-[11px]">العنوان</Label><Input className="h-8 text-xs" value={storeInfo.address} onChange={e => upd("address", e.target.value)} /></div>
          <div className="space-y-1"><Label className="text-[11px]">وصف المتجر</Label><Textarea value={storeInfo.description} onChange={e => upd("description", e.target.value)} className="text-xs min-h-[64px]" rows={2} /></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="space-y-1"><Label className="text-[11px] flex items-center gap-1"><Clock className="h-2.5 w-2.5" /> ساعات العمل</Label><Input className="h-8 text-xs" value={storeInfo.hours} onChange={e => upd("hours", e.target.value)} /></div>
            <div className="space-y-1"><Label className="text-[11px] flex items-center gap-1"><Globe className="h-2.5 w-2.5" /> اللغة</Label>
              <Select value={storeInfo.language} onValueChange={v => upd("language", v)}><SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="ar">العربية</SelectItem><SelectItem value="en">English</SelectItem></SelectContent></Select>
            </div>
          </div>
          <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={() => handleSave("معلومات المتجر")}><Save className="h-3 w-3" /> حفظ</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2 px-4 pt-4"><CardTitle className="text-xs font-semibold flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" /> التواصل الاجتماعي</CardTitle></CardHeader>
        <CardContent className="space-y-2.5 px-4 pb-4">
          {([["facebook", "📘", "facebook.com/..."], ["instagram", "📸", "instagram.com/..."], ["twitter", "🐦", "x.com/..."], ["tiktok", "🎵", "tiktok.com/..."]] as const).map(([key, icon, ph]) => (
            <div key={key} className="flex items-center gap-2"><span className="text-sm shrink-0">{icon}</span><Input placeholder={ph} dir="ltr" className="h-8 text-xs" value={socials[key] || ""} onChange={e => setSocials(s => ({ ...s, [key]: e.target.value }))} /></div>
          ))}
          <Button size="sm" variant="outline" className="gap-1 h-7 text-[11px]" onClick={() => handleSave("روابط التواصل")}><Save className="h-3 w-3" /> حفظ</Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default StoreSettings;
