import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Sliders, AlertTriangle } from "lucide-react";

export interface FeatureFlags {
  maintenanceMode: boolean;
  storeCheckout: boolean;
  quoteRequests: boolean;
  liveChat: boolean;
  workshopRegistration: boolean;
  cashOnDelivery: boolean;
  bankTransfers: boolean;
}

export const DEFAULT_FLAGS: FeatureFlags = {
  maintenanceMode: false,
  storeCheckout: true,
  quoteRequests: true,
  liveChat: true,
  workshopRegistration: true,
  cashOnDelivery: true,
  bankTransfers: true,
};

interface FeatureFlagsTabProps {
  flags: FeatureFlags;
  onToggleFlag: (key: keyof FeatureFlags) => void;
}

export const FeatureFlagsTab: React.FC<FeatureFlagsTabProps> = ({
  flags,
  onToggleFlag,
}) => {
  return (
    <Card className="rounded-2xl border-border/80 shadow-sm">
      <CardHeader className="pb-4 border-b border-border/60">
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <Sliders className="w-4 h-4 text-primary" />
          مفاتيح التحكم المباشر بميزات المتجر (Feature Flags)
        </CardTitle>
        <CardDescription className="text-xs">
          التحكم الفوري في إتاحة بوابات الدفع، طلبات التسعير، أو تشغيل وضع الصيانة دون الحاجة لإعادة نشر الكود.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-6 space-y-4">
        {/* Maintenance Mode Box */}
        <div className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/5 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <p className="text-sm font-bold text-foreground">وضع الصيانة الشامل (Maintenance Mode)</p>
              {flags.maintenanceMode && (
                <Badge className="bg-rose-500 text-white text-[10px]">نشط الآن</Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground max-w-xl">
              عند التفعيل، يتم عرض شاشة صيانة مؤقتة للمستخدمين العاديين وإيقاف عمليات الشراء مع إبقاء لوحة التحكم للمدراء فقط.
            </p>
          </div>
          <Switch
            checked={flags.maintenanceMode}
            onCheckedChange={() => onToggleFlag("maintenanceMode")}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl border border-border/80 bg-card flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-foreground">بوابة الشراء وإتمام الطلبات (Checkout)</p>
              <p className="text-[11px] text-muted-foreground">السماح للعملاء بإنشاء طلبات شراء جديدة من السلة</p>
            </div>
            <Switch
              checked={flags.storeCheckout}
              onCheckedChange={() => onToggleFlag("storeCheckout")}
            />
          </div>

          <div className="p-4 rounded-2xl border border-border/80 bg-card flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-foreground">استقبال طلبات التسعير الخاصة (Special Quotes)</p>
              <p className="text-[11px] text-muted-foreground">تمكين العملاء والورش من إرسال طلبات تسعير مخصصة</p>
            </div>
            <Switch
              checked={flags.quoteRequests}
              onCheckedChange={() => onToggleFlag("quoteRequests")}
            />
          </div>

          <div className="p-4 rounded-2xl border border-border/80 bg-card flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-foreground">نظام المحادثة والدعم اللحظي (Live Chat)</p>
              <p className="text-[11px] text-muted-foreground">إتاحة نافذة الدعم الفني والمراسلة المباشرة</p>
            </div>
            <Switch
              checked={flags.liveChat}
              onCheckedChange={() => onToggleFlag("liveChat")}
            />
          </div>

          <div className="p-4 rounded-2xl border border-border/80 bg-card flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-foreground">تسجيل حسابات الورش والشركات (B2B)</p>
              <p className="text-[11px] text-muted-foreground">إتاحة استمارة التوثيق لعملاء الجملة والورش</p>
            </div>
            <Switch
              checked={flags.workshopRegistration}
              onCheckedChange={() => onToggleFlag("workshopRegistration")}
            />
          </div>

          <div className="p-4 rounded-2xl border border-border/80 bg-card flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-foreground">الدفع عند الاستلام (COD)</p>
              <p className="text-[11px] text-muted-foreground">إظهار خيار الدفع نقداً عند تسليم الشحنة</p>
            </div>
            <Switch
              checked={flags.cashOnDelivery}
              onCheckedChange={() => onToggleFlag("cashOnDelivery")}
            />
          </div>

          <div className="p-4 rounded-2xl border border-border/80 bg-card flex items-center justify-between">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-foreground">التحويلات البنكية ومحفظة كريمي/النجم</p>
              <p className="text-[11px] text-muted-foreground">قبول إشعارات التحويل المصرفي المباشر</p>
            </div>
            <Switch
              checked={flags.bankTransfers}
              onCheckedChange={() => onToggleFlag("bankTransfers")}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FeatureFlagsTab;
