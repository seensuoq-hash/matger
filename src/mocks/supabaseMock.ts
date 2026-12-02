// LOCAL-ONLY mock Supabase client for design audits. Never committed to main.
// Activated with VITE_MOCK_ADMIN=true.

const fakeUser = {
  id: "00000000-0000-0000-0000-000000000001",
  email: "2030.karim2@gmail.com",
  user_metadata: { full_name: "Mock Admin" },
  app_metadata: {},
  aud: "authenticated",
  created_at: new Date().toISOString(),
};
const fakeSession = {
  access_token: "mock",
  refresh_token: "mock",
  expires_in: 3600,
  token_type: "bearer",
  user: fakeUser,
};

const row = (over: Record<string, any>) => ({
  id: crypto.randomUUID ? crypto.randomUUID() : String(Math.random()),
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  status: "pending",
  is_active: true,
  name: "قطعة تجريبية",
  name_ar: "فلتر زيت تويوتا",
  name_en: "Test Part",
  title: "إشعار تجريبي",
  message: "نص تجريبي للعرض فقط",
  description: "وصف تجريبي",
  email: "customer@example.com",
  phone: "777123456",
  price: 150,
  original_price: 170,
  total: 150,
  subtotal: 140,
  quantity: 2,
  stock_quantity: 12,
  stock_qty: 12,
  min_stock: 3,
  discount_percentage: 12,
  image_urls: [],
  images: [],
  user_id: fakeUser.id,
  role: "admin",
  ...over,
});

const stubs: Record<string, any[]> = {
  products: [row({ name_ar: "فلتر زيت تويوتا كامري" }), row({ name_ar: "هيس خلفي راف فور" }), row({ name_ar: "فرامل أمامية نيسان" })],
  orders: [
    row({ order_number: "ORD-1001", status: "pending", payment_status: "unpaid", total: 150, customer_name: "محمد أحمد", wilaya: "عدن", governorate: "عدن", city: "عدن", address: "شارع تجريبي", items: [] }),
    row({ order_number: "ORD-1002", status: "shipped", payment_status: "paid", total: 320 }),
    row({ order_number: "ORD-1003", status: "delivered", payment_status: "paid", total: 89 }),
  ],
  order_items: [row({ product_name: "فلتر زيت", quantity: 1, price: 150 })],
  order_timeline: [row({ status: "pending" })],
  quote_requests: [row({ part_name: "طرمبة ماء", car_model: "كامري 2018", status: "pending" }), row({ status: "quoted" })],
  returns: [row({ reason: "القطعة غير مطابقة", status: "pending" })],
  profiles: [row({ full_name: "محمد أحمد", customer_type: "normal" }), row({ full_name: "ورشة النور", customer_type: "workshop" })],
  categories: [row({ name_ar: "فرامل" }), row({ name_ar: "فلاتر" })],
  coupons: [row({ code: "SAVE10", discount_percentage: 10, discount_type: "percentage", discount_value: 10, used_count: 3 })],
  notifications: [row({ title: "طلب جديد", message: "وصل طلب جديد" })],
  user_notification_reads: [],
  activity_log: [row({ action: "update", entity: "product", details: "تعديل منتج" })],
  store_settings: [row({ key: "store_name", value: "قطع غيار اليمن" })],
  inventory_movements: [row({ movement_type: "in", quantity: 5 })],
  delivery_zones: [row({ name_ar: "عدن", fee: 500 })],
  exchange_rates: [],
  user_roles: [row({ role: "super_admin" })],
  support_messages: [row({ sender_type: "customer" })],
  wishlist: [],
  user_addresses: [row({ city: "عدن", address: "شارع تجريبي", is_default: true })],
  user_vehicles: [row({ make: "Toyota", model: "Camry", year: 2018 })],
  product_reviews: [row({ rating: 5, comment: "ممتاز" })],
};

function makeBuilder(result: any): any {
  return new Proxy(function () {}, {
    get(_t, prop) {
      if (prop === "then") return (onF: any, onR: any) => Promise.resolve(result).then(onF, onR);
      if (prop === "catch") return (onR: any) => Promise.resolve(result).catch(onR);
      if (prop === "finally") return (onF: any) => Promise.resolve(result).finally(onF);
      if (prop === Symbol.toPrimitive) return () => "[mock]";
      return (..._args: any[]) => makeBuilder(result);
    },
    apply() {
      return makeBuilder(result);
    },
  });
}

// Seed role flags so route guards see admin before the async check lands.
try {
  localStorage.setItem("is_admin_user", "true");
  localStorage.setItem("is_moderator_user", "true");
  localStorage.setItem("is_super_admin_user", "true");
} catch { /* ignore */ }

export const mockSupabase = {
  from: (table: string) => makeBuilder({ data: stubs[table] ?? [], error: null, count: (stubs[table] ?? []).length }),
  rpc: (name: string) => {
    if (name === "is_admin") return Promise.resolve({ data: true, error: null });
    return Promise.resolve({ data: null, error: null });
  },
  auth: {
    onAuthStateChange: (cb: any) => {
      setTimeout(() => cb("SIGNED_IN", fakeSession), 0);
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
    getSession: async () => ({ data: { session: fakeSession }, error: null }),
    getUser: async () => ({ data: { user: fakeUser }, error: null }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async () => ({ data: { session: fakeSession, user: fakeUser }, error: null }),
    signUp: async () => ({ data: { session: fakeSession, user: fakeUser }, error: null }),
  },
  channel: () => makeBuilder({}),
  removeChannel: () => Promise.resolve("ok"),
  storage: {
    from: () => ({
      getPublicUrl: () => ({ data: { publicUrl: "" } }),
      upload: async () => ({ data: null, error: null }),
      remove: async () => ({ data: null, error: null }),
    }),
  },
  functions: { invoke: async () => ({ data: {}, error: null }) },
};
