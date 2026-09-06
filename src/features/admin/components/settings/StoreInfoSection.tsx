import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Store, Globe, Smartphone, Mail, MapPin, Clock, Loader2, FileCheck, Image as ImageIcon } from "lucide-react";
import type { StoreInfo } from "../../hooks/useAdminSettingsManager";

export type { StoreInfo };

interface StoreInfoSectionProps {
  storeInfo: StoreInfo;
  onUpdate: (key: string, val: string) => void;
  onSave: () => void;
  isSaving: boolean;
}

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
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">اسم المنشأة أو المتجر الرسمي *</Label>
            <Input
              className="h-8 text-xs"
              value={storeInfo.name}
              onChange={(e) => onUpdate("name", e.target.value)}
              placeholder="مثال: مؤسسة قطع غيار اليمن"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">الاسم المختصر (في الهيدر)</Label>
            <Input
              className="h-8 text-xs"
              value={storeInfo.shortName}
              onChange={(e) => onUpdate("shortName", e.target.value)}
              placeholder="مثال: قطع اليمن"
            />
          </div>
        </div>

        {/* Commercial Registration & Logo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <FileCheck className="h-3.5 w-3.5 text-muted-foreground" />
              رقم السجل التجاري / الترخيص
            </Label>
            <Input
              className="h-8 text-xs font-mono"
              dir="ltr"
              value={storeInfo.crNumber || ""}
              onChange={(e) => onUpdate("crNumber", e.target.value)}
              placeholder="مثال: 1010-5892"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <ImageIcon className="h-3.5 w-3.5 text-muted-foreground" />
              رابط شعار المتجر (Logo URL)
            </Label>
            <Input
              className="h-8 text-xs font-mono"
              dir="ltr"
              value={storeInfo.logoUrl || ""}
              onChange={(e) => onUpdate("logoUrl", e.target.value)}
              placeholder="https://example.com/logo.png"
            />
          </div>
        </div>

        {/* Contact Numbers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <Smartphone className="h-3.5 w-3.5 text-muted-foreground" />
              رقم هاتف خدمة العملاء
            </Label>
            <Input
              className="h-8 text-xs font-mono"
              value={storeInfo.phone}
              onChange={(e) => onUpdate("phone", e.target.value)}
              dir="ltr"
              placeholder="771000000"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <Smartphone className="h-3.5 w-3.5 text-muted-foreground" />
              رقم واتساب المبيعات والدعم
            </Label>
            <Input
              className="h-8 text-xs font-mono"
              value={storeInfo.whatsapp}
              onChange={(e) => onUpdate("whatsapp", e.target.value)}
              dir="ltr"
              placeholder="771000000"
            />
          </div>
        </div>

        {/* Email & City */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <Mail className="h-3.5 w-3.5 text-muted-foreground" />
              البريد الإلكتروني الرسمي
            </Label>
            <Input
              className="h-8 text-xs font-mono"
              value={storeInfo.email}
              onChange={(e) => onUpdate("email", e.target.value)}
              dir="ltr"
              placeholder="info@yemenparts.com"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
              المدينة والمحافظة
            </Label>
            <Input
              className="h-8 text-xs"
              value={storeInfo.city}
              onChange={(e) => onUpdate("city", e.target.value)}
              placeholder="صنعاء"
            />
          </div>
        </div>

        {/* Address */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium">العنوان التفصيلي وموقع المستودع</Label>
          <Input
            className="h-8 text-xs"
            value={storeInfo.address}
            onChange={(e) => onUpdate("address", e.target.value)}
            placeholder="شارع الزبيري، بجوار بنك التسليف..."
          />
        </div>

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
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
              أوقات الدوام والعمل
            </Label>
            <Input
              className="h-8 text-xs"
              value={storeInfo.hours}
              onChange={(e) => onUpdate("hours", e.target.value)}
              placeholder="8:00 صباحاً - 10:00 مساءً"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium flex items-center gap-1">
              <Globe className="h-3.5 w-3.5 text-muted-foreground" />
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
