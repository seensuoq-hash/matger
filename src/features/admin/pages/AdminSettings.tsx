import AdminLayout from "../components/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Store,
  CreditCard,
  Truck,
  Receipt,
  Bell,
  Shield,
  FileText,
  Wrench,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAdminSettingsManager } from "../hooks/useAdminSettingsManager";

// Tab Components
import StoreSettings from "../components/settings/StoreSettings";
import PaymentSettings from "../components/settings/PaymentSettings";
import ShippingSettings from "../components/settings/ShippingSettings";
import TaxSettings from "../components/settings/TaxSettings";
import NotificationSettings from "../components/settings/NotificationSettings";
import SecuritySettings from "../components/settings/SecuritySettings";
import PoliciesSettings from "../components/settings/PoliciesSettings";
import MaintenanceSettings from "../components/settings/MaintenanceSettings";

const tabsConfig = [
  { value: "store", label: "المتجر", icon: Store },
  { value: "payment", label: "الدفع والصرافة", icon: CreditCard },
  { value: "shipping", label: "الشحن والتوصيل", icon: Truck },
  { value: "tax", label: "الضرائب والفوترة", icon: Receipt },
  { value: "notifications", label: "الإشعارات", icon: Bell },
  { value: "security", label: "الأمان والحساب", icon: Shield },
  { value: "policies", label: "السياسات والشروط", icon: FileText },
  { value: "maintenance", label: "الصيانة والنسخ", icon: Wrench },
] as const;

export const AdminSettings = () => {
  const {
    isLoading,
    refetch,
    // States & Setters
    storeInfo,
    setStoreInfo,
    socials,
    setSocials,
    paymentSettings,
    setPaymentSettings,
    shippingSettings,
    setShippingSettings,
    taxSettings,
    setTaxSettings,
    notifSettings,
    setNotifSettings,
    securitySettings,
    setSecuritySettings,
    policies,
    setPolicies,
    maintenance,
    setMaintenance,
    // Actions
    saveSetting,
    exportSettingsJson,
  } = useAdminSettingsManager();

  return (
    <AdminLayout>
      <div className="space-y-4">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-1 border-b border-border/40">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
              إعدادات النظام والمتجر
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              إدارة الهوية التجارية، بوابات الدفع، الشحن، الضرائب وسياسات المتجر
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="h-8 text-xs gap-1.5"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              تحديث الإعدادات
            </Button>
          </div>
        </div>

        {/* Loading state skeleton */}
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-64 w-full rounded-xl" />
          </div>
        ) : (
          <Tabs defaultValue="store" className="space-y-4">
            {/* Scrollable Tabs List */}
            <div className="w-full overflow-x-auto pb-1 scrollbar-none">
              <TabsList className="h-9 p-1 inline-flex w-auto min-w-full justify-start sm:justify-center gap-1 bg-muted/70">
                {tabsConfig.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <TabsTrigger
                      key={tab.value}
                      value={tab.value}
                      className="text-xs py-1.5 px-3 flex items-center gap-1.5 data-[state=active]:shadow-sm"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </div>

            {/* Tab 1: Store Settings */}
            <TabsContent value="store" className="mt-0 space-y-4 focus-visible:outline-none">
              <StoreSettings
                storeInfo={storeInfo}
                setStoreInfo={setStoreInfo}
                socials={socials as unknown as Record<string, string>}
                setSocials={setSocials as unknown as React.Dispatch<React.SetStateAction<Record<string, string>>>}
              />
            </TabsContent>

            {/* Tab 2: Payment & Exchange Accounts */}
            <TabsContent value="payment" className="mt-0 space-y-4 focus-visible:outline-none">
              <PaymentSettings
                settings={paymentSettings}
                setSettings={setPaymentSettings}
                onSave={(val) => saveSetting("payment_settings", val, "إعدادات الدفع وحسابات الصرافة")}
              />
            </TabsContent>

            {/* Tab 3: Shipping & Delivery */}
            <TabsContent value="shipping" className="mt-0 space-y-4 focus-visible:outline-none">
              <ShippingSettings
                settings={shippingSettings}
                setSettings={setShippingSettings}
                onSave={(val) => saveSetting("shipping_settings", val, "إعدادات الشحن والتوصيل")}
              />
            </TabsContent>

            {/* Tab 4: Tax & Invoicing */}
            <TabsContent value="tax" className="mt-0 space-y-4 focus-visible:outline-none">
              <TaxSettings
                settings={taxSettings}
                setSettings={setTaxSettings}
                onSave={(val) => saveSetting("tax_settings", val, "إعدادات الضرائب")}
              />
            </TabsContent>

            {/* Tab 5: Notifications */}
            <TabsContent value="notifications" className="mt-0 space-y-4 focus-visible:outline-none">
              <NotificationSettings
                settings={notifSettings}
                setSettings={setNotifSettings}
              />
            </TabsContent>

            {/* Tab 6: Security & Access */}
            <TabsContent value="security" className="mt-0 space-y-4 focus-visible:outline-none">
              <SecuritySettings
                settings={securitySettings}
                setSettings={setSecuritySettings}
                onSave={(val) => saveSetting("security_settings", val, "سياسات الأمان")}
              />
            </TabsContent>

            {/* Tab 7: Policies & Terms */}
            <TabsContent value="policies" className="mt-0 space-y-4 focus-visible:outline-none">
              <PoliciesSettings
                policies={policies}
                setPolicies={setPolicies}
                onSave={(val) => saveSetting("policies", val, "السياسات والشروط")}
              />
            </TabsContent>

            {/* Tab 8: Maintenance & Backup */}
            <TabsContent value="maintenance" className="mt-0 space-y-4 focus-visible:outline-none">
              <MaintenanceSettings
                settings={maintenance}
                setSettings={setMaintenance}
                onSave={(val) => saveSetting("maintenance_mode", val, "وضع الصيانة")}
                onExportJson={exportSettingsJson}
              />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
