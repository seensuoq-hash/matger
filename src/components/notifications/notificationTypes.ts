import { Package, Truck, Tag, CheckCircle, Bell } from "lucide-react";

export const notificationTypeConfig: Record<
  string,
  { icon: typeof Package; color: string; label: string }
> = {
  order: { icon: Package, color: "bg-primary/10 text-primary", label: "طلب" },
  shipping: { icon: Truck, color: "bg-warning/10 text-warning", label: "شحن" },
  offer: { icon: Tag, color: "bg-success/10 text-success", label: "عرض" },
  delivered: { icon: CheckCircle, color: "bg-success/10 text-success", label: "تم التوصيل" },
  info: { icon: Bell, color: "bg-primary/10 text-primary", label: "معلومات" },
  promo: { icon: Tag, color: "bg-success/10 text-success", label: "ترويج" },
  system: { icon: Bell, color: "bg-muted text-muted-foreground", label: "نظام" },
  warning: { icon: Bell, color: "bg-warning/10 text-warning", label: "تنبيه" },
  "تحديث طلب": { icon: Package, color: "bg-primary/10 text-primary", label: "طلب" },
  "عرض": { icon: Tag, color: "bg-success/10 text-success", label: "عرض" },
  "تنبيه": { icon: Bell, color: "bg-warning/10 text-warning", label: "تنبيه" },
};

export interface AppNotification {
  id: string;
  user_id?: string | null;
  target?: string;
  type: string;
  title: string;
  body?: string;
  link?: string;
  created_at: string;
  read_at?: string | null;
}
