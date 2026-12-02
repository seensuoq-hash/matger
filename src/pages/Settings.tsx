import { ArrowRight, Moon, Sun, Bell, Globe, Shield, Trash2, ChevronLeft, Sparkles } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { Switch } from "@/components/ui/switch";

import { toast } from "sonner";
import { isPromoTheme, togglePromoTheme } from "@/lib/brandTheme";

const Settings = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(document.documentElement.classList.contains("dark"));
  const [promo, setPromo] = useState(isPromoTheme());
  const togglePromo = () => setPromo(togglePromoTheme());
  
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("user_settings");
      return saved ? JSON.parse(saved) : { pushNotifications: true, orderUpdates: true, promoNotifications: false, language: "ar" };
    } catch {
      return { pushNotifications: true, orderUpdates: true, promoNotifications: false, language: "ar" };
    }
  });

  const updateSetting = (key: string, val: any) => {
    setSettings((prev: any) => {
      const next = { ...prev, [key]: val };
      try { localStorage.setItem("user_settings", JSON.stringify(next)); } catch {}
      return next;
    });
    toast.success("تم حفظ التعديل بنجاح");
  };

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
    setDarkMode(!darkMode);
    try { localStorage.setItem("theme", !darkMode ? "dark" : "light"); } catch {}
  };

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
        <p className="text-base font-bold">الإعدادات</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">إعدادات الحساب والتفضيلات</h1>
          <p className="text-sm text-muted-foreground mt-1">خصص مظهر التطبيق، اللغات، التنبيهات وإعدادات الأمان</p>
        </div>
        <button onClick={() => navigate(-1)} className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors">
          <ArrowRight className="w-4 h-4" /> رجوع
        </button>
      </div>

      <div className="max-w-3xl mx-auto space-y-6" dir="rtl">
        {/* Appearance & Language */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
            <h3 className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">مظهر الواجهة</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {darkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-warning" />}
                <div>
                  <p className="text-sm font-bold text-foreground">الوضع الداكن (Dark Mode)</p>
                  <p className="text-xs text-muted-foreground">تفعيل الوضع المريح للعينين</p>
                </div>
              </div>
              <Switch checked={darkMode} onCheckedChange={toggleDark} />
            </div>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#FF8C00]" />
                <div>
                  <p className="text-sm font-bold text-foreground">الهوية الترويجية (Seen Promo)</p>
                  <p className="text-xs text-muted-foreground">تصميم مطابق لهوية سين المرسلة، مع إبقاء التصميم الحالي كخيار</p>
                </div>
              </div>
              <Switch checked={promo} onCheckedChange={togglePromo} />
            </div>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
            <h3 className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">لغة النظام</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">اللغة المفضلة</p>
                  <p className="text-xs text-muted-foreground">لغة واجهة المستخدم</p>
                </div>
              </div>
              <select
                value={settings.language}
                onChange={(e) => updateSetting("language", e.target.value)}
                className="text-sm bg-background border border-border px-3 py-1.5 rounded-xl outline-none font-semibold text-foreground"
                dir="rtl"
              >
                <option value="ar">العربية (اليمن)</option>
                <option value="en">English (US)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <section className="bg-card rounded-2xl border border-border shadow-sm p-5 space-y-4">
          <h3 className="text-sm font-bold text-foreground pb-2 border-b border-border">إعدادات الإشعارات والتنبيهات</h3>
          <div className="divide-y divide-border">
            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">إشعارات النظام المنبثقة</p>
                  <p className="text-xs text-muted-foreground">تلقي تنبيهات عند حدوث أي نشاط في الحساب</p>
                </div>
              </div>
              <Switch checked={settings.pushNotifications} onCheckedChange={(v) => updateSetting("pushNotifications", v)} />
            </div>

            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">تحديثات حالة الطلبات والشحن</p>
                  <p className="text-xs text-muted-foreground">إشعارك فور تغيير حالة طلبك أو تحرك الشحنة</p>
                </div>
              </div>
              <Switch checked={settings.orderUpdates} onCheckedChange={(v) => updateSetting("orderUpdates", v)} />
            </div>

            <div className="py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-bold text-foreground">عروض الخصم والكوبونات الحصرية</p>
                  <p className="text-xs text-muted-foreground">تنبيهك بالعروض الترويجية وخصومات قطع الغيار</p>
                </div>
              </div>
              <Switch checked={settings.promoNotifications} onCheckedChange={(v) => updateSetting("promoNotifications", v)} />
            </div>
          </div>
        </section>

        {/* Privacy & Security */}
        <section className="bg-card rounded-2xl border border-border shadow-sm p-5 space-y-3">
          <h3 className="text-sm font-bold text-foreground pb-2 border-b border-border">الخصوصية والأمان</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button className="p-4 rounded-xl border border-border hover:border-primary/40 bg-background flex items-center justify-between transition-colors">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm font-bold text-foreground">تغيير كلمة المرور</span>
              </div>
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            </button>
            <button onClick={() => navigate("/terms")} className="p-4 rounded-xl border border-border hover:border-primary/40 bg-background flex items-center justify-between transition-colors">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm font-bold text-foreground">الشروط وسياسة الخصوصية</span>
              </div>
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </section>

        {/* Danger zone */}
        <section className="bg-destructive/5 rounded-2xl border border-destructive/20 p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-destructive">حذف الحساب نهائياً</p>
            <p className="text-xs text-muted-foreground mt-0.5">سيتم حذف كافة بياناتك وعناوينك وسجل الطلبات ولا يمكن استرجاعها</p>
          </div>
          <button className="px-4 py-2 bg-destructive text-destructive-foreground text-xs font-bold rounded-xl hover:bg-destructive/90 transition-colors">
            حذف الحساب
          </button>
        </section>

        <p className="text-center text-xs text-muted-foreground pt-4">إصدار منصة أوتوبارتس هب 2.4.0 — صنعاء، اليمن</p>
      </div>
    </AppLayout>
  );
};

export default Settings;
