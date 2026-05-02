import { useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StoreSettings from "../components/settings/StoreSettings";
import NotificationSettings from "../components/settings/NotificationSettings";
import PaymentSettings from "../components/settings/PaymentSettings";
import SecuritySettings from "../components/settings/SecuritySettings";

const AdminSettings = () => {
  const [storeInfo, setStoreInfo] = useState({
    name: "مؤسسة قطع غيار اليمن", shortName: "قطع اليمن",
    phone: "771000000", whatsapp: "771000000",
    email: "info@yemenparts.com", city: "صنعاء",
    address: "شارع الزبيري، بجوار بنك التسليف",
    description: "متجر متخصص في بيع قطع غيار السيارات الأصلية والبديلة في اليمن.",
    hours: "8:00 صباحاً - 10:00 مساءً", language: "ar",
  });
  const [socials, setSocials] = useState<Record<string, string>>({ facebook: "", instagram: "", twitter: "", tiktok: "" });
  const [notifSettings, setNotifSettings] = useState({ newOrder: true, bankTransfer: true, outOfStock: true, returnRequest: true, newCustomer: false, dailySummary: false, sound: true });
  const [paymentSettings, setPaymentSettings] = useState({ cod: true, exchange: true, exchangeAccount: true, deferred: false, confirmTimeout: "24", defaultCurrency: "SAR" });
  const [securitySettings, setSecuritySettings] = useState({ autoLogout: true, loginNotify: true, blockFailed: false });
  const [taxSettings, setTaxSettings] = useState({ enabled: false, rate: "0", taxNumber: "", inclusive: true });
  const [policies, setPolicies] = useState({
    returns: "يحق للعميل إرجاع المنتج خلال 7 أيام بشرط الحالة الأصلية مع الإيصال.",
    warranty: "جميع المنتجات الأصلية مضمونة لسنة ضد عيوب التصنيع.",
    wholesale: "الحد الأدنى 5,000 ر.س. الدفع خلال 30 يوم.",
    government: "يشترط خطاب رسمي مختوم. الأسعار حسب العقود.",
  });

  return (
    <AdminLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-lg font-bold text-foreground">الإعدادات</h1>
          <p className="text-[11px] text-muted-foreground">إعدادات المتجر والنظام</p>
        </div>

        <Tabs defaultValue="store" className="space-y-3">
          <TabsList className="w-full grid grid-cols-4 h-8">
            <TabsTrigger value="store" className="text-[10px]">🏪 المتجر</TabsTrigger>
            <TabsTrigger value="notifications" className="text-[10px]">🔔 إشعارات</TabsTrigger>
            <TabsTrigger value="payment" className="text-[10px]">💳 الدفع</TabsTrigger>
            <TabsTrigger value="security" className="text-[10px]">🔐 أمان</TabsTrigger>
          </TabsList>

          <TabsContent value="store"><StoreSettings storeInfo={storeInfo} setStoreInfo={setStoreInfo} socials={socials} setSocials={setSocials} /></TabsContent>
          <TabsContent value="notifications"><NotificationSettings settings={notifSettings} setSettings={setNotifSettings} /></TabsContent>
          <TabsContent value="payment"><PaymentSettings settings={paymentSettings} setSettings={setPaymentSettings} /></TabsContent>
          <TabsContent value="security"><SecuritySettings securitySettings={securitySettings} setSecuritySettings={setSecuritySettings} taxSettings={taxSettings} setTaxSettings={setTaxSettings} policies={policies} setPolicies={setPolicies} /></TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
