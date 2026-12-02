// Settings section state shapes and their defaults.
// Split out of useAdminSettingsManager.ts for maintainability.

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
  name: "سين | Seen",
  shortName: "سين",
  phone: "",
  whatsapp: "",
  email: "",
  city: "",
  address: "",
  description: "قطع غيار السيارات بكل ثقة.",
  hours: "",
  language: "ar",
  logoUrl: "",
  crNumber: "",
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
