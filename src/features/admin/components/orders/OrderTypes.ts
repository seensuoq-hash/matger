export type OrderStatus = "جديد" | "قيد المعالجة" | "قيد الشحن" | "مكتمل" | "ملغي";
export type PaymentMethod = "كاش" | "تحويل صرافة" | "حساب صرافة";
export type PaymentStatus = "بانتظار التأكيد" | "مؤكد" | "مرفوض";

export interface OrderItem { name: string; sku: string; qty: number; price: number; }
export interface Order {
  id: string; customer: string; customerType: string; phone: string;
  items: OrderItem[]; total: number; status: OrderStatus;
  paymentMethod: PaymentMethod; paymentStatus: PaymentStatus;
  exchange?: string; date: string; city: string; address: string;
  deliveryFee: number; notes?: string;
  timeline: { status: string; date: string; note?: string }[];
}

export const statuses: OrderStatus[] = ["جديد", "قيد المعالجة", "قيد الشحن", "مكتمل", "ملغي"];

export const statusConfig: Record<OrderStatus, { icon: string; color: string }> = {
  "جديد": { icon: "Clock", color: "bg-accent text-accent-foreground" },
  "قيد المعالجة": { icon: "ShoppingCart", color: "bg-warning/10 text-warning" },
  "قيد الشحن": { icon: "Truck", color: "bg-primary/10 text-primary" },
  "مكتمل": { icon: "CheckCircle", color: "bg-primary/10 text-primary" },
  "ملغي": { icon: "XCircle", color: "bg-destructive/10 text-destructive" },
};

export const paymentStatusColor: Record<PaymentStatus, string> = {
  "بانتظار التأكيد": "bg-warning/10 text-warning",
  "مؤكد": "bg-primary/10 text-primary",
  "مرفوض": "bg-destructive/10 text-destructive",
};

export const initialOrders: Order[] = [
  { id: "ORD-1024", customer: "أحمد محمد", customerType: "عادي", phone: "771234567", items: [{ name: "بواجي NGK إيريديوم", sku: "NGK-IR-5", qty: 2, price: 90 }, { name: "فلتر هواء تويوتا", sku: "FLT-AIR-TC", qty: 1, price: 50 }, { name: "فلتر زيت بوش", sku: "BSH-OIL-03", qty: 1, price: 40 }], total: 310, status: "جديد", paymentMethod: "كاش", paymentStatus: "مؤكد", date: "2026-04-01", city: "صنعاء", address: "شارع حدة، بجوار مسجد الصالح", deliveryFee: 40, timeline: [{ status: "جديد", date: "2026-04-01 10:30", note: "تم استلام الطلب" }] },
  { id: "ORD-1023", customer: "ورشة الأمين", customerType: "ورشة", phone: "773456789", items: [{ name: "تيل فرامل سيراميك", sku: "BRK-CER-01", qty: 4, price: 100 }, { name: "هوبات فرامل خلفية", sku: "BRK-DSC-R", qty: 2, price: 150 }, { name: "مساعدات KYB", sku: "KYB-F-001", qty: 2, price: 250 }], total: 1600, status: "قيد الشحن", paymentMethod: "تحويل صرافة", paymentStatus: "بانتظار التأكيد", exchange: "الكريمي", date: "2026-04-01", city: "تعز", address: "شارع جمال، قرب دوار المطار", deliveryFee: 50, timeline: [{ status: "جديد", date: "2026-04-01 08:00" }, { status: "قيد المعالجة", date: "2026-04-01 10:00", note: "تم تجهيز الطلب" }, { status: "قيد الشحن", date: "2026-04-02 09:00", note: "تم تسليم الشحنة للسائق" }] },
  { id: "ORD-1022", customer: "وزارة النقل", customerType: "حكومي", phone: "771112233", items: [{ name: "فلتر هواء تويوتا", sku: "FLT-AIR-TC", qty: 10, price: 50 }, { name: "فلتر زيت بوش", sku: "BSH-OIL-03", qty: 10, price: 40 }, { name: "بواجي NGK إيريديوم", sku: "NGK-IR-5", qty: 20, price: 90 }], total: 2700, status: "مكتمل", paymentMethod: "حساب صرافة", paymentStatus: "مؤكد", exchange: "العمقي", date: "2026-03-31", city: "عدن", address: "كريتر، شارع الملكة أروى", deliveryFee: 0, notes: "طلب حكومي - مطلوب فاتورة رسمية", timeline: [{ status: "جديد", date: "2026-03-31 08:00" }, { status: "قيد المعالجة", date: "2026-03-31 09:00" }, { status: "قيد الشحن", date: "2026-03-31 14:00" }, { status: "مكتمل", date: "2026-04-02 11:00", note: "تم التسليم والتوقيع" }] },
  { id: "ORD-1021", customer: "تجارة العولقي", customerType: "جملة", phone: "772233445", items: [{ name: "تيل فرامل سيراميك", sku: "BRK-CER-01", qty: 25, price: 85 }, { name: "فلتر هواء تويوتا", sku: "FLT-AIR-TC", qty: 50, price: 42 }], total: 4225, status: "قيد المعالجة", paymentMethod: "تحويل صرافة", paymentStatus: "بانتظار التأكيد", exchange: "البسيري", date: "2026-03-31", city: "صنعاء", address: "شارع 26 سبتمبر", deliveryFee: 0, notes: "عميل جملة - خصم 15%", timeline: [{ status: "جديد", date: "2026-03-31 14:00" }, { status: "قيد المعالجة", date: "2026-04-01 08:00", note: "جاري تجهيز الطلب" }] },
  { id: "ORD-1020", customer: "علي حسين", customerType: "عادي", phone: "775566778", items: [{ name: "شمعات LED هيونداي", sku: "LED-HY-01", qty: 1, price: 180 }], total: 180, status: "ملغي", paymentMethod: "كاش", paymentStatus: "مرفوض", date: "2026-03-30", city: "إب", address: "شارع العدين", deliveryFee: 45, timeline: [{ status: "جديد", date: "2026-03-30 16:00" }, { status: "ملغي", date: "2026-03-30 18:00", note: "ألغي بطلب من العميل" }] },
  { id: "ORD-1019", customer: "مركز الوفاء", customerType: "ورشة", phone: "779988776", items: [{ name: "سير مروحة تويوتا", sku: "BLT-FN-TC", qty: 3, price: 35 }, { name: "بواجي NGK إيريديوم", sku: "NGK-IR-5", qty: 6, price: 90 }], total: 645, status: "جديد", paymentMethod: "تحويل صرافة", paymentStatus: "بانتظار التأكيد", exchange: "الكريمي", date: "2026-03-30", city: "الحديدة", address: "شارع صنعاء", deliveryFee: 60, timeline: [{ status: "جديد", date: "2026-03-30 11:00" }] },
];

export const exportOrdersCSV = (orders: Order[]) => {
  if (!orders.length) return;
  const rows = orders.map(o => ({
    "رقم الطلب": o.id, "العميل": o.customer, "النوع": o.customerType,
    "المدينة": o.city, "المبلغ": o.total, "التوصيل": o.deliveryFee,
    "طريقة الدفع": o.paymentMethod, "حالة الدفع": o.paymentStatus,
    "الحالة": o.status, "التاريخ": o.date,
  }));
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(","), ...rows.map(r => headers.map(h => `"${r[h as keyof typeof r]}"`).join(","))].join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "الطلبات.csv";
  link.click();
  URL.revokeObjectURL(link.href);
};
