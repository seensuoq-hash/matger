import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Save, Loader2, RotateCcw, ShieldCheck, Building2, Landmark, Lock } from "lucide-react";
import { useState } from "react";
import type { PoliciesSettingsState } from "../../hooks/useAdminSettingsManager";

interface Props {
  policies: PoliciesSettingsState;
  setPolicies: React.Dispatch<React.SetStateAction<PoliciesSettingsState>>;
  onSave: (policies: PoliciesSettingsState) => Promise<boolean>;
}

const policyFields = [
  {
    key: "returns",
    label: "سياسة الإرجاع والاستبدال",
    icon: RotateCcw,
    desc: "الشروط والمدد المسموح بها لإرجاع قطع الغيار واسترداد الأموال",
    placeholder: "حدد مهلة الإرجاع وحالة القطعة وكرتون المنتج...",
  },
  {
    key: "warranty",
    label: "شروط الضمان للقطع الأصلية والبديلة",
    icon: ShieldCheck,
    desc: "فترات الضمان والعيوب المصنعية المشمولة والاستثناءات",
    placeholder: "حدد مدد الضمان حسب نوع القطعة ووكيل الضمان...",
  },
  {
    key: "wholesale",
    label: "شروط عملاء الجملة والورش المعتمدة",
    icon: Building2,
    desc: "الحدود الائتمانية والحد الأدنى للطلبات وفترات السداد",
    placeholder: "حدد شروط التسجيل والحد الأدنى لقيمة الطلب...",
  },
  {
    key: "government",
    label: "شروط الجهات الحكومية والشركات",
    icon: Landmark,
    desc: "متطلبات خطابات التعميد والفواتير الضريبية وتسهيلات الدفع",
    placeholder: "حدد الإجراءات المطلوبة للمناقصات والتعميدات...",
  },
  {
    key: "privacy",
    label: "سياسة الخصوصية وحماية البيانات",
    icon: Lock,
    desc: "كيفية التعامل مع بيانات العملاء وسريتها",
    placeholder: "وضح التزام المتجر بحماية بيانات المتسوقين...",
  },
] as const;

export const PoliciesSettings = ({ policies, setPolicies, onSave }: Props) => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(policies);
    setIsSaving(false);
  };

  const updatePolicy = (key: keyof PoliciesSettingsState, value: string) => {
    setPolicies((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold">الشروط والسياسات العامة</CardTitle>
                <CardDescription className="text-xs">
                  صياغة وإدارة اللوائح والسياسات القانونية التي تظهر لعملاء المتجر
                </CardDescription>
              </div>
            </div>
            <Button size="sm" type="submit" disabled={isSaving} className="gap-1.5 h-8 text-xs font-medium">
              {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              حفظ السياسات
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 px-4 pt-4 pb-4">
          {policyFields.map((field) => {
            const Icon = field.icon;
            return (
              <div key={field.key} className="space-y-1.5 p-3 rounded-lg border border-border/60 bg-muted/20">
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                  <Label className="text-xs font-semibold text-foreground">{field.label}</Label>
                </div>
                <p className="text-[11px] text-muted-foreground">{field.desc}</p>
                <Textarea
                  value={policies[field.key as keyof PoliciesSettingsState] || ""}
                  onChange={(e) => updatePolicy(field.key as keyof PoliciesSettingsState, e.target.value)}
                  placeholder={field.placeholder}
                  className="text-xs min-h-[72px] leading-relaxed resize-y bg-background"
                  rows={3}
                />
              </div>
            );
          })}
        </CardContent>
      </Card>
    </form>
  );
};

export default PoliciesSettings;
