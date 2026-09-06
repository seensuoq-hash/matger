import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Shield, Save, KeyRound, Loader2, Lock, Clock } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { SecuritySettingsState } from "../../hooks/useAdminSettingsManager";

const secItems = [
  { key: "autoLogout", label: "تسجيل الخروج التلقائي", desc: "إنهاء الجلسة تلقائياً عند عدم وجود أي نشاط لفترة محددة" },
  { key: "loginNotify", label: "إشعار تسجيل دخول جديد", desc: "إرسال تنبيه فوري عند تسجيل الدخول من متصفح أو جهاز غير معروف" },
  { key: "blockFailed", label: "الحماية من الهجمات التكرارية", desc: "حظر تسجيل الدخول مؤقتاً بعد استنفاد محاولات كلمة المرور الخاطئة" },
] as const;

interface Props {
  settings: SecuritySettingsState;
  setSettings: React.Dispatch<React.SetStateAction<SecuritySettingsState>>;
  onSave: (settings: SecuritySettingsState) => Promise<boolean>;
}

export const SecuritySettings = ({ settings, setSettings, onSave }: Props) => {
  const [isSaving, setIsSaving] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPass, setIsChangingPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(settings);
    setIsSaving(false);
  };

  const updateField = <K extends keyof SecuritySettingsState>(key: K, value: SecuritySettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleChangePassword = async () => {
    if (!newPassword || newPassword.length < 6) {
      toast.error("يجب أن تكون كلمة المرور 6 خانات على الأقل");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("كلمتا المرور غير متطابقتين");
      return;
    }

    setIsChangingPass(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      toast.success("تم تحديث كلمة المرور لحساب المشرف بنجاح");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      toast.error(err?.message || "فشل تحديث كلمة المرور");
    } finally {
      setIsChangingPass(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Change Admin Password Card */}
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-primary/10 text-primary">
              <KeyRound className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">تغيير كلمة مرور المشرف</CardTitle>
              <CardDescription className="text-xs">
                تحديث بيانات تسجيل الدخول لحساب المدير الحالي في النظام
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 px-4 pt-4 pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">كلمة المرور الجديدة</Label>
              <Input
                type="password"
                className="h-8 text-xs font-mono"
                dir="ltr"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">تأكيد كلمة المرور</Label>
              <Input
                type="password"
                className="h-8 text-xs font-mono"
                dir="ltr"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
          </div>
          <div className="flex justify-end pt-1">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isChangingPass || !newPassword}
              onClick={handleChangePassword}
              className="gap-1.5 h-8 text-xs font-medium"
            >
              {isChangingPass ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Lock className="h-3.5 w-3.5" />}
              تحديث كلمة المرور
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Access and Session Security Policies */}
      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-sm font-semibold">سياسات حماية الجلسة والوصول</CardTitle>
                  <CardDescription className="text-xs">
                    خيارات أمان لوحة التحكم لمنع محاولات الاختراق غير المصرح بها
                  </CardDescription>
                </div>
              </div>
              <Button size="sm" type="submit" disabled={isSaving} className="gap-1.5 h-8 text-xs font-medium">
                {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                حفظ السياسات
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3.5 px-4 pt-4 pb-4">
            <div className="space-y-2">
              {secItems.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/40 hover:bg-muted/60 transition-colors"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-medium text-foreground">{item.label}</p>
                    <p className="text-[11px] text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch
                    className="scale-90"
                    checked={!!settings[item.key]}
                    onCheckedChange={(v) => updateField(item.key, v)}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                  مهلة تسجيل الخروج التلقائي (بالدقائق)
                </Label>
                <Input
                  type="number"
                  min="5"
                  className="h-8 text-xs"
                  value={settings.sessionTimeoutMinutes}
                  onChange={(e) => updateField("sessionTimeoutMinutes", e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium">الحد الأقصى لمحاولات الدخول الخاطئة</Label>
                <Input
                  type="number"
                  min="3"
                  className="h-8 text-xs"
                  value={settings.maxFailedAttempts}
                  onChange={(e) => updateField("maxFailedAttempts", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default SecuritySettings;
