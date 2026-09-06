import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, Download, Save, Loader2, Wrench, ShieldAlert } from "lucide-react";
import { useState } from "react";
import type { MaintenanceSettingsState } from "../../hooks/useAdminSettingsManager";

interface Props {
  settings: MaintenanceSettingsState;
  setSettings: React.Dispatch<React.SetStateAction<MaintenanceSettingsState>>;
  onSave: (settings: MaintenanceSettingsState) => Promise<boolean>;
  onExportJson: () => void;
}

export const MaintenanceSettings = ({ settings, setSettings, onSave, onExportJson }: Props) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(settings);
    setIsSaving(false);
  };

  const updateField = <K extends keyof MaintenanceSettingsState>(key: K, value: MaintenanceSettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Card className={settings.enabled ? "border-amber-500/50 bg-amber-500/5" : ""}>
          <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-amber-500/10 text-amber-500">
                  <Wrench className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-sm font-semibold">وضع الصيانة والتوقف المؤقت</CardTitle>
                  <CardDescription className="text-xs">
                    إيقاف واجهة المتجر مؤقتاً أمام العملاء لأغراض التحديث والصيانة الدورية
                  </CardDescription>
                </div>
              </div>
              <Button size="sm" type="submit" disabled={isSaving} className="gap-1.5 h-8 text-xs font-medium">
                {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                حفظ الإعداد
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 px-4 pt-4 pb-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/40">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                  تفعيل وضع الصيانة
                </p>
                <p className="text-[11px] text-muted-foreground">
                  عند تفعيله، سيتم تحويل الزوار إلى صفحة صيانة مخصصة بينما تظل لوحة التحكم متاحة للمشرفين
                </p>
              </div>
              <Switch
                className="scale-95"
                checked={settings.enabled}
                onCheckedChange={(v) => updateField("enabled", v)}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-medium">رسالة الصيانة التوضيحية للعملاء</Label>
              <Textarea
                rows={3}
                className="text-xs min-h-[70px] bg-background resize-y"
                value={settings.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="اكتب رسالة اعتذار وتوضيح سبب الصيانة..."
              />
            </div>

            <div className="space-y-1.5 max-w-sm">
              <Label className="text-xs font-medium">المدة التقديرية لإعادة الفتح</Label>
              <Input
                className="h-8 text-xs bg-background"
                value={settings.estimatedReturn}
                onChange={(e) => updateField("estimatedReturn", e.target.value)}
                placeholder="مثال: ساعتين / 45 دقيقة"
              />
            </div>

            {settings.enabled && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  <strong>تنبيه:</strong> وضع الصيانة مفعل حالياً. المتجر غير متاح للزوار حتى تقوم بإلغاء التفعيل وحفظ الإعداد.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </form>

      {/* Backup & Export Card */}
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-primary/10 text-primary">
              <Download className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">النسخ الاحتياطي وتصدير البيانات</CardTitle>
              <CardDescription className="text-xs">
                تنزيل نسخة احتياطية لكافة إعدادات وسياسات وحسابات المتجر بصيغة JSON
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 px-4 pt-4 pb-4">
          <p className="text-xs text-muted-foreground leading-relaxed">
            يمكنك حفظ نسخة من إعدادات المتجر الحالية والاحتفاظ بها محلياً للرجوع إليها في أي وقت أو استخدامها في بيئة أخرى.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onExportJson}
              className="gap-1.5 h-8 text-xs font-medium"
            >
              <Download className="h-3.5 w-3.5" />
              تصدير ملف الإعدادات (JSON Backup)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MaintenanceSettings;
