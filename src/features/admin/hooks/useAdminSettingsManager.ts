import { useState, useEffect, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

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
  logoUrl?: string;
  crNumber?: string;
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  twitter: string;
  tiktok: string;
  snapchat?: string;
  youtube?: string;
}

export interface ExchangeAccount {
  id: string;
  provider: string; // e.g. "الكريمي للصرافة", "النجم للصرافة", "بنك التضامن"
  accountName: string;
  accountNumber: string;
  iban?: string;
  note?: string;
  active: boolean;
}

export interface PaymentSettingsState {
  cod: boolean;
  exchange: boolean;
  exchangeAccount: boolean;
  deferred: boolean;
  confirmTimeout: string;
  defaultCurrency: "SAR" | "YER" | "USD";
  exchangeAccounts: ExchangeAccount[];
}

export interface ShippingSettingsState {
  standardRate: number;
  freeShippingThreshold: number;
  estimatedDeliveryTime: string;
  allowBranchPickup: boolean;
  branchPickupAddress: string;
  remoteAreasFee: number;
  deliveryNotes: string;
}

export interface TaxSettingsState {
  enabled: boolean;
  rate: string;
  taxNumber: string;
  inclusive: boolean;
  showTaxOnInvoice: boolean;
}

export interface NotificationSettingsState {
  newOrder: boolean;
  bankTransfer: boolean;
  outOfStock: boolean;
  returnRequest: boolean;
  newCustomer: boolean;
  dailySummary: boolean;
  sound: boolean;
}

export interface SecuritySettingsState {
  autoLogout: boolean;
  loginNotify: boolean;
  blockFailed: boolean;
  maxFailedAttempts: string;
  sessionTimeoutMinutes: string;
}

export interface PoliciesSettingsState {
  returns: string;
  warranty: string;
  wholesale: string;
  government: string;
  privacy: string;
}

export interface MaintenanceSettingsState {
  enabled: boolean;
  message: string;
  estimatedReturn: string;
}

export const defaultStoreInfo: StoreInfo = {
  name: "مؤسسة قطع غيار اليمن",
  shortName: "قطع اليمن",
  phone: "771000000",
  whatsapp: "771000000",
  email: "info@yemenparts.com",
  city: "صنعاء",
  address: "شارع الزبيري، بجوار بنك التسليف",
  description: "متجر متخصص في بيع قطع غيار السيارات الأصلية والبديلة في اليمن.",
  hours: "8:00 صباحاً - 10:00 مساءً",
  language: "ar",
  logoUrl: "",
  crNumber: "1010-5892",
};

export const defaultSocials: SocialLinks = {
  facebook: "",
  instagram: "",
  twitter: "",
  tiktok: "",
  snapchat: "",
  youtube: "",
};

export const defaultPaymentSettings: PaymentSettingsState = {
  cod: true,
  exchange: true,
  exchangeAccount: true,
  deferred: false,
  confirmTimeout: "24",
  defaultCurrency: "SAR",
  exchangeAccounts: [
    {
      id: "1",
      provider: "بنك الكريمي للتمويل الأصغر الإسلامي",
      accountName: "مؤسسة قطع غيار اليمن للتجارة",
      accountNumber: "123456789",
      iban: "YE0000000000123456789",
      note: "تحويل الحساب المميز - سداد فوري",
      active: true,
    },
    {
      id: "2",
      provider: "النجم للحوالات المالية",
      accountName: "محمد عبد الله - وكيل استلام",
      accountNumber: "771000000",
      note: "حوالة بالاسم والهاتف مع إرسال رقم السند",
      active: true,
    },
  ],
};

export const defaultShippingSettings: ShippingSettingsState = {
  standardRate: 15,
  freeShippingThreshold: 500,
  estimatedDeliveryTime: "24 - 48 ساعة",
  allowBranchPickup: true,
  branchPickupAddress: "الفرع الرئيسي - صنعاء شارع الزبيري",
  remoteAreasFee: 30,
  deliveryNotes: "الشحن يشمل جميع المحافظات اليمنية عبر مكاتب النقل المعتمدة.",
};

export const defaultTaxSettings: TaxSettingsState = {
  enabled: false,
  rate: "0",
  taxNumber: "",
  inclusive: true,
  showTaxOnInvoice: false,
};

export const defaultNotificationSettings: NotificationSettingsState = {
  newOrder: true,
  bankTransfer: true,
  outOfStock: true,
  returnRequest: true,
  newCustomer: false,
  dailySummary: false,
  sound: true,
};

export const defaultSecuritySettings: SecuritySettingsState = {
  autoLogout: true,
  loginNotify: true,
  blockFailed: false,
  maxFailedAttempts: "5",
  sessionTimeoutMinutes: "30",
};

export const defaultPolicies: PoliciesSettingsState = {
  returns: "يحق للعميل إرجاع المنتج خلال 7 أيام من تاريخ الاستلام بشرط أن تكون القطعة بحالتها الأصلية وغير مركبة مع وجود الفاتورة الأصلية وكرتون المنتج.",
  warranty: "جميع قطع الغيار الأصلية مضمونة لمدة سنة كاملة ضد العيوب المصنعية، والقطع البديلة والتجارية تتبع ضمان الوكيل المعتمد (3 إلى 6 أشهر).",
  wholesale: "الحد الأدنى لطلبات الجملة 5,000 ريال سعودي. تسهيلات دفع حتى 30 يوماً للورش والموزعين المعتمدين بعد تقييم الائتمان.",
  government: "يشترط وجود خطاب تعميد رسمي مختوم من الجهة الطالبة، وتطبق شروط العقود والمناقصات الحكومية المعتمدة.",
  privacy: "نلتزم بالحفاظ على سرية بيانات العملاء والمشتريات وعدم مشاركتها مع أي طرف ثالث لأي أغراض تجارية.",
};

export const defaultMaintenanceSettings: MaintenanceSettingsState = {
  enabled: false,
  message: "المتجر قيد الصيانة الدورية لتحديث الأنظمة وتحسين الخدمة. نعتذر عن الإزعاج وسنعود قريباً!",
  estimatedReturn: "ساعتين",
};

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
