import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, Store, Globe, Smartphone, Mail, MapPin, Clock, Loader2 } from "lucide-react";

export interface StoreInfo {
  name: string;
  shortName: string;
  phone: string;
  whatsapp: string;
  email: string;
  city: string;
  address: string;
  description: string;
  hours: string;
  language: string;
}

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
      <CardHeader className="pb-2 px-4 pt-4">
        <CardTitle className="text-xs font-semibold flex items-center gap-1.5">
          <Store className="h-3.5 w-3.5" /> معلومات المتجر
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 px-4 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <Label className="text-[11px]">اسم المتجر</Label>
            <Input className="h-8 text-xs" value={storeInfo.name} onChange={(e) => onUpdate("name", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-[11px]">الاسم المختصر</Label>
            <Input className="h-8 text-xs" value={storeInfo.shortName} onChange={(e) => onUpdate("shortName", e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <Label className="text-[11px] flex items-center gap-1">
              <Smartphone className="h-2.5 w-2.5" /> الهاتف
            </Label>
            <Input
              className="h-8 text-xs"
              value={storeInfo.phone}
              onChange={(e) => onUpdate("phone", e.target.value)}
              dir="ltr"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[11px] flex items-center gap-1">
              <Smartphone className="h-2.5 w-2.5" /> واتساب
            </Label>
            <Input
              className="h-8 text-xs"
              value={storeInfo.whatsapp}
              onChange={(e) => onUpdate("whatsapp", e.target.value)}
              dir="ltr"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <Label className="text-[11px] flex items-center gap-1">
              <Mail className="h-2.5 w-2.5" /> البريد
            </Label>
            <Input
              className="h-8 text-xs"
              value={storeInfo.email}
              onChange={(e) => onUpdate("email", e.target.value)}
              dir="ltr"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-[11px] flex items-center gap-1">
              <MapPin className="h-2.5 w-2.5" /> المدينة
            </Label>
            <Input className="h-8 text-xs" value={storeInfo.city} onChange={(e) => onUpdate("city", e.target.value)} />
          </div>
        </div>

        <div className="space-y-1">
          <Label className="text-[11px]">العنوان</Label>
          <Input
            className="h-8 text-xs"
            value={storeInfo.address}
            onChange={(e) => onUpdate("address", e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <Label className="text-[11px]">وصف المتجر</Label>
          <Textarea
            value={storeInfo.description}
            onChange={(e) => onUpdate("description", e.target.value)}
            className="text-xs min-h-[64px]"
            rows={2}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <Label className="text-[11px] flex items-center gap-1">
              <Clock className="h-2.5 w-2.5" /> ساعات العمل
            </Label>
            <Input className="h-8 text-xs" value={storeInfo.hours} onChange={(e) => onUpdate("hours", e.target.value)} />
          </div>
          <div className="space-y-1">
            <Label className="text-[11px] flex items-center gap-1">
              <Globe className="h-2.5 w-2.5" /> اللغة
            </Label>
            <Select value={storeInfo.language} onValueChange={(v) => onUpdate("language", v)}>
              <SelectTrigger className="h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ar">العربية</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          size="sm"
          className="gap-1 h-7 text-[11px]"
          onClick={onSave}
          disabled={isSaving}
        >
          {isSaving ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <Save className="h-3 w-3" />
          )}
          {isSaving ? "جاري الحفظ..." : "حفظ"}
        </Button>
      </CardContent>
    </Card>
  );
};
