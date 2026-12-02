import { useState, useEffect, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export type {
  StoreInfo,
  SocialLinks,
  ExchangeAccount,
  PaymentSettingsState,
  ShippingSettingsState,
  TaxSettingsState,
  NotificationSettingsState,
  SecuritySettingsState,
  PoliciesSettingsState,
  MaintenanceSettingsState,
} from "./settingsTypes";
export {
  defaultStoreInfo,
  defaultSocials,
  defaultPaymentSettings,
  defaultShippingSettings,
  defaultTaxSettings,
  defaultNotificationSettings,
  defaultSecuritySettings,
  defaultPolicies,
  defaultMaintenanceSettings,
} from "./settingsTypes";
import {
  defaultStoreInfo,
  defaultSocials,
  defaultPaymentSettings,
  defaultShippingSettings,
  defaultTaxSettings,
  defaultNotificationSettings,
  defaultSecuritySettings,
  defaultPolicies,
  defaultMaintenanceSettings,
} from "./settingsTypes";
import type {
  StoreInfo,
  SocialLinks,
  PaymentSettingsState,
  ShippingSettingsState,
  TaxSettingsState,
  NotificationSettingsState,
  SecuritySettingsState,
  PoliciesSettingsState,
  MaintenanceSettingsState,
} from "./settingsTypes";

export function useAdminSettingsManager() {
  const queryClient = useQueryClient();

  // 1. Fetch settings from Supabase store_settings table
  const {
    data: rawSettings,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin_store_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("store_settings").select("*");
      if (error) throw error;
      const mapped: Record<string, any> = {};
      (data || []).forEach((row) => {
        mapped[row.key] = row.value;
      });
      return mapped;
    },
    staleTime: 5 * 60 * 1000,
  });

  // Local states
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(defaultStoreInfo);
  const [socials, setSocials] = useState<SocialLinks>(defaultSocials);
  const [paymentSettings, setPaymentSettings] = useState<PaymentSettingsState>(defaultPaymentSettings);
  const [shippingSettings, setShippingSettings] = useState<ShippingSettingsState>(defaultShippingSettings);
  const [taxSettings, setTaxSettings] = useState<TaxSettingsState>(defaultTaxSettings);
  const [notifSettings, setNotifSettings] = useState<NotificationSettingsState>(defaultNotificationSettings);
  const [securitySettings, setSecuritySettings] = useState<SecuritySettingsState>(defaultSecuritySettings);
  const [policies, setPolicies] = useState<PoliciesSettingsState>(defaultPolicies);
  const [maintenance, setMaintenance] = useState<MaintenanceSettingsState>(defaultMaintenanceSettings);

  // Synchronize local states when fetched data arrives
  useEffect(() => {
    if (rawSettings) {
      if (rawSettings.store_info) setStoreInfo((prev) => ({ ...prev, ...rawSettings.store_info }));
      if (rawSettings.socials) setSocials((prev) => ({ ...prev, ...rawSettings.socials }));
      if (rawSettings.payment_settings) setPaymentSettings((prev) => ({ ...prev, ...rawSettings.payment_settings }));
      if (rawSettings.shipping_settings) setShippingSettings((prev) => ({ ...prev, ...rawSettings.shipping_settings }));
      if (rawSettings.tax_settings) setTaxSettings((prev) => ({ ...prev, ...rawSettings.tax_settings }));
      if (rawSettings.notification_settings) setNotifSettings((prev) => ({ ...prev, ...rawSettings.notification_settings }));
      if (rawSettings.security_settings) setSecuritySettings((prev) => ({ ...prev, ...rawSettings.security_settings }));
      if (rawSettings.policies) setPolicies((prev) => ({ ...prev, ...rawSettings.policies }));
      if (rawSettings.maintenance_mode) setMaintenance((prev) => ({ ...prev, ...rawSettings.maintenance_mode }));
    }
  }, [rawSettings]);

  // Mutation for saving any section
  const saveMutation = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: any }) => {
      const { data, error } = await supabase
        .from("store_settings")
        .upsert({ key, value }, { onConflict: "key" })
        .select();
      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin_store_settings"] });
      queryClient.invalidateQueries({ queryKey: ["store_settings"] });
    },
  });

  const saveSetting = useCallback(
    async (key: string, value: any, label: string) => {
      try {
        await saveMutation.mutateAsync({ key, value });
        toast.success(`تم حفظ ${label} بنجاح`);
        return true;
      } catch (err: any) {
        const msg = err?.message || `حدث خطأ أثناء حفظ ${label}`;
        toast.error(msg);
        return false;
      }
    },
    [saveMutation]
  );

  // Export full settings configuration as JSON file
  const exportSettingsJson = useCallback(() => {
    const config = {
      exportDate: new Date().toISOString(),
      storeInfo,
      socials,
      paymentSettings,
      shippingSettings,
      taxSettings,
      notifSettings,
      securitySettings,
      policies,
      maintenance,
    };
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `store-settings-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("تم تصدير ملف النسخة الاحتياطية بنجاح");
  }, [
    storeInfo,
    socials,
    paymentSettings,
    shippingSettings,
    taxSettings,
    notifSettings,
    securitySettings,
    policies,
    maintenance,
  ]);

  return {
    isLoading,
    isError,
    isSaving: saveMutation.isPending,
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
  };
}
