import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, Save, Plus, Trash2, Loader2, Building, DollarSign, Clock } from "lucide-react";
import { useState } from "react";
import type { PaymentSettingsState, ExchangeAccount } from "../../hooks/useAdminSettingsManager";

const methods = [
  { key: "cod", label: "كاش عند الاستلام (COD)", desc: "سداد قيمة الطلب نقداً عند تسليم القطع للعميل", icon: "💵" },
  { key: "exchange", label: "حوالة عبر شبكات الصرافة", desc: "تحويل الحوالة باسم المستلم المعتمد ورفع صورة السند", icon: "🏦" },
  { key: "exchangeAccount", label: "إيداع بحساب صرافة مباشر", desc: "إيداع مباشر لحساب المتجر (الكريمي، النجم، التضامن...)", icon: "💳" },
  { key: "deferred", label: "دفع آجل وتسهيلات", desc: "متاح فقط لعملاء الجملة والورش والجهات الحكومية المعتمدة", icon: "📋" },
] as const;

interface Props {
  settings: PaymentSettingsState;
  setSettings: React.Dispatch<React.SetStateAction<PaymentSettingsState>>;
  onSave: (settings: PaymentSettingsState) => Promise<boolean>;
}

export const PaymentSettings = ({ settings, setSettings, onSave }: Props) => {
  const [isSaving, setIsSaving] = useState(false);
  const [newProvider, setNewProvider] = useState("");
  const [newAccName, setNewAccName] = useState("");
  const [newAccNumber, setNewAccNumber] = useState("");
  const [newNote, setNewNote] = useState("");
  const [showAddAccount, setShowAddAccount] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onSave(settings);
    setIsSaving(false);
  };

  const updateField = <K extends keyof PaymentSettingsState>(key: K, value: PaymentSettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleAddAccount = () => {
    if (!newProvider.trim() || !newAccNumber.trim()) return;
    const newAcc: ExchangeAccount = {
      id: Date.now().toString(),
      provider: newProvider.trim(),
      accountName: newAccName.trim() || settings.exchangeAccounts[0]?.accountName || "",
      accountNumber: newAccNumber.trim(),
      note: newNote.trim(),
      active: true,
    };
    setSettings((prev) => ({
      ...prev,
      exchangeAccounts: [...(prev.exchangeAccounts || []), newAcc],
    }));
    setNewProvider("");
    setNewAccName("");
    setNewAccNumber("");
    setNewNote("");
    setShowAddAccount(false);
  };

  const handleRemoveAccount = (id: string) => {
    setSettings((prev) => ({
      ...prev,
      exchangeAccounts: (prev.exchangeAccounts || []).filter((acc) => acc.id !== id),
    }));
  };

  const handleToggleAccount = (id: string, active: boolean) => {
    setSettings((prev) => ({
      ...prev,
      exchangeAccounts: (prev.exchangeAccounts || []).map((acc) =>
        acc.id === id ? { ...acc, active } : acc
      ),
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Payment methods toggles */}
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                <CreditCard className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold">بوابات وطرق الدفع النشطة</CardTitle>
                <CardDescription className="text-xs">
                  تحديد الطرق المتاحة للعملاء عند إتمام طلب الشراء
                </CardDescription>
              </div>
            </div>
            <Button size="sm" type="submit" disabled={isSaving} className="gap-1.5 h-8 text-xs font-medium">
              {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              حفظ الإعدادات
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-2.5 px-4 pt-4 pb-4">
          {methods.map((m) => (
            <div
              key={m.key}
              className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/40 hover:bg-muted/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-base p-1 rounded-md bg-background border border-border/60">{m.icon}</span>
                <div>
                  <p className="text-xs font-medium text-foreground">{m.label}</p>
                  <p className="text-[11px] text-muted-foreground">{m.desc}</p>
                </div>
              </div>
              <Switch
                className="scale-90"
                checked={!!settings[m.key]}
                onCheckedChange={(v) => updateField(m.key, v)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Currency & Timeout */}
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <CardTitle className="text-sm font-semibold">العملات ومواعيد التأكيد</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3.5 px-4 pt-4 pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                مهلة رفع إيصال التحويل (ساعات)
              </Label>
              <Input
                type="number"
                min="1"
                className="h-8 text-xs"
                value={settings.confirmTimeout}
                onChange={(e) => updateField("confirmTimeout", e.target.value)}
              />
              <p className="text-[10px] text-muted-foreground">يتم إلغاء الطلب تلقائياً بعد انقضاء المهلة في حال عدم تأكيد السداد</p>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5 text-muted-foreground" />
                العملة الافتراضية لعرض الأسعار
              </Label>
              <Select
                value={settings.defaultCurrency}
                onValueChange={(v: "SAR" | "YER" | "USD") => updateField("defaultCurrency", v)}
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                  <SelectItem value="YER">ريال يمني (YER)</SelectItem>
                  <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-[10px] text-muted-foreground">العملة الأساسية لتقييم المنتجات وتسعيرها في النظام</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Yemeni Exchange / Bank Accounts Management */}
      <Card>
        <CardHeader className="pb-3 px-4 pt-4 border-b border-border/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-primary/10 text-primary">
                <Building className="h-4 w-4" />
              </div>
              <div>
                <CardTitle className="text-sm font-semibold">حسابات الصرافة والبنوك المعتمدة</CardTitle>
                <CardDescription className="text-xs">
                  الحسابات التي تظهر للعملاء عند اختيار الدفع عبر التحويل البنكي أو الصرافة
                </CardDescription>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowAddAccount(!showAddAccount)}
              className="gap-1 h-7 text-[11px]"
            >
              <Plus className="h-3 w-3" />
              إضافة حساب
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 px-4 pt-4 pb-4">
          {showAddAccount && (
            <div className="p-3 rounded-lg border border-primary/30 bg-primary/5 space-y-3">
              <p className="text-xs font-semibold text-primary">إضافة حساب صرافة جديد</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <Label className="text-[11px]">اسم جهة التحويل أو البنك *</Label>
                  <Input
                    className="h-8 text-xs"
                    value={newProvider}
                    onChange={(e) => setNewProvider(e.target.value)}
                    placeholder="مثال: بنك الكريمي، النجم، بنك التضامن..."
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px]">اسم صاحب الحساب / المستفيد *</Label>
                  <Input
                    className="h-8 text-xs"
                    value={newAccName}
                    onChange={(e) => setNewAccName(e.target.value)}
                    placeholder="الاسم الرباعي المعتمد"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px]">رقم الحساب أو الهاتف *</Label>
                  <Input
                    className="h-8 text-xs font-mono"
                    dir="ltr"
                    value={newAccNumber}
                    onChange={(e) => setNewAccNumber(e.target.value)}
                    placeholder="مثال: 12345678 أو 771000000"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[11px]">ملاحظات أو نوع الحساب (اختياري)</Label>
                  <Input
                    className="h-8 text-xs"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="مثال: سداد مميز، حساب جاري بالريال السعودي..."
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={() => setShowAddAccount(false)}
                >
                  إلغاء
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-7 text-xs"
                  disabled={!newProvider.trim() || !newAccNumber.trim()}
                  onClick={handleAddAccount}
                >
                  إضافة للقائمة
                </Button>
              </div>
            </div>
          )}

          {(!settings.exchangeAccounts || settings.exchangeAccounts.length === 0) ? (
            <p className="text-xs text-muted-foreground text-center py-4">لا توجد حسابات صرافة مضافة حالياً.</p>
          ) : (
            <div className="space-y-2">
              {settings.exchangeAccounts.map((acc) => (
                <div
                  key={acc.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/60 bg-muted/30"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-foreground">{acc.provider}</span>
                      {!acc.active && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">معطل</span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      المستفيد: <span className="font-medium text-foreground">{acc.accountName}</span> | الرقم:{" "}
                      <span className="font-mono text-primary font-semibold" dir="ltr">{acc.accountNumber}</span>
                    </p>
                    {acc.note && <p className="text-[10px] text-muted-foreground/80">{acc.note}</p>}
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch
                      className="scale-75"
                      checked={acc.active}
                      onCheckedChange={(v) => handleToggleAccount(acc.id, v)}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive hover:bg-destructive/10"
                      onClick={() => handleRemoveAccount(acc.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </form>
  );
};

export default PaymentSettings;
