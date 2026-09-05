export type OrderStatus = "جديد" | "قيد المعالجة" | "قيد الشحن" | "مكتمل" | "ملغي";
export type PaymentMethod = "كاش" | "تحويل صرافة" | "حساب صرافة";
export type PaymentStatus = "بانتظار التأكيد" | "مؤكد" | "مرفوض";

export interface OrderItem {
  name: string;
  sku: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  customer: string;
  customerType: string;
  phone: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  exchange?: string;
  date: string;
  city: string;
  address: string;
  deliveryFee: number;
  notes?: string;
  timeline: { status: string; date: string; note?: string }[];
  time?: string;
  _dbId?: string;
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

/**
 * Properly escape a CSV field to prevent injection through quotes/commas/newlines.
 * RFC 4180 compliant: wrap in double quotes, escape internal quotes by doubling them.
 */
export const csvEscape = (value: unknown): string => {
  if (value === null || value === undefined) return "";
  const str = String(value);
  // Escape: wrap in quotes and double any internal quotes
  return `"${str.replace(/"/g, '""')}"`;
};

export const exportOrdersCSV = (orders: Order[]) => {
  if (!orders.length) {
    throw new Error("لا توجد طلبات للتصدير");
  }

  const rows = orders.map((o) => ({
    "رقم الطلب": o.id,
    "العميل": o.customer,
    "النوع": o.customerType,
    "المدينة": o.city,
    "المبلغ": o.total,
    "التوصيل": o.deliveryFee,
    "طريقة الدفع": o.paymentMethod,
    "حالة الدفع": o.paymentStatus,
    "الحالة": o.status,
    "التاريخ": o.date,
  }));

  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => csvEscape(r[h as keyof typeof r])).join(",")),
  ].join("\r\n");

  // BOM for Excel UTF-8 support
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = `orders-${new Date().toISOString().split("T")[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};