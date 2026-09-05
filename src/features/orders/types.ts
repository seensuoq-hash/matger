import { Clock, Truck, CheckCircle2, XCircle } from "lucide-react";

export const orderTabs = ["الكل", "جديد", "قيد الشحن", "مكتمل", "ملغي"];

export const orderStatusConfig: Record<string, { color: string; icon: typeof Clock; progressStep: number }> = {
  "جديد": { color: "text-warning bg-warning/10 border-warning/20", icon: Clock, progressStep: 0 },
  "قيد المعالجة": { color: "text-warning bg-warning/10 border-warning/20", icon: Clock, progressStep: 0 },
  "قيد الشحن": { color: "text-primary bg-primary/10 border-primary/20", icon: Truck, progressStep: 1 },
  "مكتمل": { color: "text-success bg-success/10 border-success/20", icon: CheckCircle2, progressStep: 2 },
  "ملغي": { color: "text-destructive bg-destructive/10 border-destructive/20", icon: XCircle, progressStep: -1 },
};

export const orderProgressSteps = ["جديد", "قيد الشحن", "مكتمل"];

export interface OrderRow {
  id: string;
  orderNumber: string;
  status: string;
  date: string;
  total: number;
  city: string;
  paymentMethod: string;
}
