import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Store, Globe, Smartphone, Mail, MapPin, Clock, Loader2, FileCheck, Image as ImageIcon } from "lucide-react";
import type { StoreInfo } from "../../hooks/useAdminSettingsManager";
import { StoreInfoField } from "./store-info/StoreInfoField";

export type { StoreInfo };

interface StoreInfoSectionProps {
  storeInfo: StoreInfo;
  onUpdate: (key: string, val: string) => void;
  onSave: () => void;
  isSaving: boolean;
}

const iconCls = "h-3.5 w-3.5 text-muted-foreground";

export const StoreInfoSection = ({
  storeInfo,
  onUpdate,
  onSave,
  isSaving,
}: StoreInfoSectionProps) => {
  return (
    <Card>
      <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-primary/10 text-primary">
              <Store className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">بيانات وهوية المتجر</CardTitle>
              <CardDescription className="text-xs">
                المعلومات الأساسية وبيانات الاتصال التي تظهر لعملاء المتجر
              </CardDescription>
            </div>
          </div>
          <Button
            size="sm"
            className="gap-1.5 h-8 text-xs font-medium"
            onClick={onSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            حفظ البيانات
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3.5 px-4 pt-4 pb-4">
        {/* Name and Short Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <StoreInfoField
            label="اسم المنشأة أو المتجر الرسمي *"
            value={storeInfo.name}
            onChange={(v) => onUpdate("name", v)}
            placeholder="مثال: سين | Seen"
          />
          <StoreInfoField
            label="الاسم المختصر (في الهيدر)"
            value={storeInfo.shortName}
            onChange={(v) => onUpdate("shortName", v)}
            placeholder="مثال: قطع اليمن"
          />
        </div>

        {/* Commercial Registration & Logo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <StoreInfoField
            label="رقم السجل التجاري / الترخيص"
            icon={<FileCheck className={iconCls} />}
            mono
            dir="ltr"
            value={storeInfo.crNumber || ""}
            onChange={(v) => onUpdate("crNumber", v)}
            placeholder="مثال: 1010-5892"
          />
          <StoreInfoField
            label="رابط شعار المتجر (Logo URL)"
            icon={<ImageIcon className={iconCls} />}
            mono
            dir="ltr"
            value={storeInfo.logoUrl || ""}
            onChange={(v) => onUpdate("logoUrl", v)}
            placeholder="https://example.com/logo.png"
          />
        </div>

        {/* Contact Numbers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <StoreInfoField
            label="رقم هاتف خدمة العملاء"
            icon={<Smartphone className={iconCls} />}
            mono
            dir="ltr"
            value={storeInfo.phone}
            onChange={(v) => onUpdate("phone", v)}
            placeholder="771000000"
          />
          <StoreInfoField
            label="رقم واتساب المبيعات والدعم"
            icon={<Smartphone className={iconCls} />}
            mono
            dir="ltr"
            value={storeInfo.whatsapp}
            onChange={(v) => onUpdate("whatsapp", v)}
            placeholder="771000000"
          />
        </div>

        {/* Email & City */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <StoreInfoField
            label="البريد الإلكتروني الرسمي"
            icon={<Mail className={iconCls} />}
            mono
            dir="ltr"
            value={storeInfo.email}
            onChange={(v) => onUpdate("email", v)}
            placeholder="info@yemenparts.com"
          />
          <StoreInfoField
            label="المدينة والمحافظة"
            icon={<MapPin className={iconCls} />}
            value={storeInfo.city}
            onChange={(v) => onUpdate("city", v)}
            placeholder="صنعاء"
          />
        </div>

        {/* Address */}
        <StoreInfoField
          label="العنوان التفصيلي وموقع المستودع"
          value={storeInfo.address}
          onChange={(v) => onUpdate("address", v)}
          placeholder="شارع الزبيري، بجوار بنك التسليف..."
        />

        {/* Description */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium">نبذة عن المتجر (تظهر في الفوتر ومحركات البحث)</Label>
          <Textarea
            value={storeInfo.description}
            onChange={(e) => onUpdate("description", e.target.value)}
            className="text-xs min-h-[64px] bg-background resize-y"
            rows={2}
          />
        </div>

        {/* Hours & Language */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <StoreInfoField
            label="أوقات الدوام والعمل"
            icon={<Clock className={iconCls} />}
            value={storeInfo.hours}
            onChange={(v) => onUpdate("hours", v)}
            placeholder="8:00 صباحاً - 10:00 مساءً"
          />
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <Globe className={iconCls} />
              اللغة الافتراضية للواجهة
            </Label>
            <Select value={storeInfo.language} onValueChange={(v) => onUpdate("language", v)}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ar">العربية (Arabic - RTL)</SelectItem>
                <SelectItem value="en">English (LTR)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
