export interface Customer {
  id: string; name: string; phone: string; type: string; typeLabel: string;
  city: string; totalOrders: number; totalSpent: number;
  status: "نشط" | "معلق" | "محظور"; joinDate: string; document?: string;
  systemRole?: "admin" | "moderator" | "user";
}

export const statusColors: Record<string, string> = {
  "نشط": "bg-primary/10 text-primary",
  "معلق": "bg-warning/10 text-warning",
  "محظور": "bg-destructive/10 text-destructive",
};

export const initialCustomers: Customer[] = [
  { id: "C001", name: "أحمد محمد علي", phone: "771234567", type: "retail", typeLabel: "عادي", city: "صنعاء", totalOrders: 12, totalSpent: 4500, status: "نشط", joinDate: "2026-01-15" },
  { id: "C002", name: "ورشة الأمين للصيانة", phone: "773456789", type: "workshop", typeLabel: "ورشة", city: "تعز", totalOrders: 45, totalSpent: 28000, status: "نشط", joinDate: "2025-11-20" },
  { id: "C003", name: "وزارة النقل", phone: "771112233", type: "government", typeLabel: "حكومي", city: "صنعاء", totalOrders: 8, totalSpent: 65000, status: "نشط", joinDate: "2026-02-01", document: "خطاب رسمي مختوم" },
  { id: "C004", name: "تجارة العولقي", phone: "772233445", type: "wholesale", typeLabel: "جملة", city: "عدن", totalOrders: 22, totalSpent: 120000, status: "نشط", joinDate: "2025-10-05", document: "سجل تجاري" },
  { id: "C005", name: "خالد سعيد", phone: "775566778", type: "retail", typeLabel: "عادي", city: "إب", totalOrders: 2, totalSpent: 350, status: "معلق", joinDate: "2026-03-20" },
  { id: "C006", name: "مركز الوفاء", phone: "779988776", type: "workshop", typeLabel: "ورشة", city: "الحديدة", totalOrders: 30, totalSpent: 18500, status: "نشط", joinDate: "2025-12-10" },
];
