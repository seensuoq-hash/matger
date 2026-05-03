import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminEmptyState from "../components/AdminEmptyState";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Package, ShoppingCart, Users, Settings, RotateCcw, Tag, Truck, Bell, DollarSign, Shield, Clock } from "lucide-react";

interface ActivityLog { id: string; action: string; category: string; user: string; details: string; timestamp: string; icon: any; }

const activities: ActivityLog[] = [
  { id: "A001", action: "تعديل منتج", category: "المنتجات", user: "المدير", details: "تم تحديث سعر بواجي NGK من 120 إلى 90 ر.س", timestamp: "2026-04-04 14:30", icon: Package },
  { id: "A002", action: "تأكيد طلب", category: "الطلبات", user: "المدير", details: "تم تأكيد الطلب ORD-1024 وتحويله لقيد الشحن", timestamp: "2026-04-04 13:45", icon: ShoppingCart },
  { id: "A003", action: "تأكيد دفع", category: "المدفوعات", user: "المحاسب", details: "تم تأكيد إيصال التحويل للطلب ORD-1023", timestamp: "2026-04-04 12:00", icon: DollarSign },
  { id: "A004", action: "تفعيل عميل", category: "العملاء", user: "المدير", details: "تم تفعيل حساب ورشة الأمين", timestamp: "2026-04-04 11:30", icon: Users },
  { id: "A005", action: "إنشاء كوبون", category: "الكوبونات", user: "المدير", details: "تم إنشاء كوبون BRAKE20 بخصم 20%", timestamp: "2026-04-04 10:00", icon: Tag },
  { id: "A006", action: "تحديث التوصيل", category: "التوصيل", user: "المدير", details: "تم تعديل رسوم التوصيل لمنطقة تعز", timestamp: "2026-04-03 16:00", icon: Truck },
  { id: "A007", action: "قبول مرتجع", category: "المرتجعات", user: "المدير", details: "تم قبول طلب إرجاع RET-099", timestamp: "2026-04-03 14:30", icon: RotateCcw },
  { id: "A008", action: "إرسال إشعار", category: "الإشعارات", user: "المدير", details: "تم إرسال إشعار عرض الفرامل لجميع العملاء", timestamp: "2026-04-03 10:30", icon: Bell },
  { id: "A009", action: "تحديث الإعدادات", category: "الإعدادات", user: "المدير", details: "تم تحديث معلومات المتجر", timestamp: "2026-04-02 16:00", icon: Settings },
  { id: "A010", action: "تحديث الصرف", category: "العملات", user: "المدير", details: "تم تحديث سعر الريال اليمني إلى 150", timestamp: "2026-04-02 09:00", icon: DollarSign },
  { id: "A011", action: "إضافة منتج", category: "المنتجات", user: "المدير", details: "تم إضافة فلتر وقود نيسان", timestamp: "2026-04-01 15:00", icon: Package },
  { id: "A012", action: "حظر عميل", category: "العملاء", user: "المدير", details: "تم حظر خالد سعيد بسبب مخالفة", timestamp: "2026-04-01 11:00", icon: Shield },
];

const categoryIcons: Record<string, string> = {
  "المنتجات": "text-accent-foreground bg-accent", "الطلبات": "text-primary bg-primary/10",
  "المدفوعات": "text-primary bg-primary/10", "العملاء": "text-accent-foreground bg-accent",
  "الكوبونات": "text-warning bg-warning/10", "التوصيل": "text-accent-foreground bg-accent",
  "المرتجعات": "text-warning bg-warning/10", "الإشعارات": "text-destructive bg-destructive/10",
  "الإعدادات": "text-muted-foreground bg-muted", "العملات": "text-primary bg-primary/10",
};
const categoryFilters = ["الكل", "المنتجات", "الطلبات", "المدفوعات", "العملاء", "الكوبونات", "التوصيل", "المرتجعات", "الإشعارات"];

const AdminActivityLog = () => {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("الكل");
  const debouncedSearch = useDebounce(search, 300);

  const filtered = activities.filter((a) => {
    const matchSearch = a.action.includes(debouncedSearch) || a.details.includes(debouncedSearch);
    const matchCategory = categoryFilter === "الكل" || a.category === categoryFilter;
    return matchSearch && matchCategory;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });

  const grouped = pagination.paginatedItems.reduce((acc, item) => {
    const date = item.timestamp.split(" ")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {} as Record<string, ActivityLog[]>);

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">سجل النشاطات</h1>
          <p className="text-[11px] text-muted-foreground">تتبع العمليات والتغييرات • {filtered.length} نشاط</p>
        </div>

        <Card><CardContent className="p-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1"><Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" /><Input placeholder="بحث..." value={search} onChange={(e) => setSearch(e.target.value)} className="pr-8 h-8 text-xs" /></div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}><SelectTrigger className="w-full sm:w-32 h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent>{categoryFilters.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>
          </div>
        </CardContent></Card>

        {pagination.paginatedItems.length === 0 ? (
          <AdminEmptyState title="لا توجد نشاطات" description="جرب تغيير البحث أو الفلتر" />
        ) : (
          <div className="space-y-4">
            {Object.entries(grouped).map(([date, items]) => (
              <div key={date}>
                <div className="flex items-center gap-1.5 mb-2">
                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-[10px] font-semibold text-muted-foreground">{date}</span>
                  <div className="flex-1 h-px bg-border" />
                </div>
                <div className="space-y-1.5 relative pr-3">
                  <div className="absolute right-[6px] top-0 bottom-0 w-0.5 bg-border" />
                  {items.map((activity) => {
                    const Icon = activity.icon;
                    return (
                      <div key={activity.id} className="relative flex gap-2">
                        <div className={`relative z-10 h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${categoryIcons[activity.category] || "text-muted-foreground bg-muted"}`}>
                          <Icon className="h-3 w-3" />
                        </div>
                        <Card className="flex-1">
                          <CardContent className="p-2">
                            <div className="flex items-start justify-between gap-1.5">
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-xs font-semibold text-foreground">{activity.action}</span>
                                  <Badge variant="outline" className="text-[9px] h-4">{activity.category}</Badge>
                                </div>
                                <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{activity.details}</p>
                              </div>
                              <div className="text-left shrink-0">
                                <p className="text-[9px] text-muted-foreground">{activity.timestamp.split(" ")[1]}</p>
                                <p className="text-[9px] text-muted-foreground">{activity.user}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {pagination.totalPages > 1 && <AdminTablePagination {...pagination} />}
      </div>
    </AdminLayout>
  );
};

export default AdminActivityLog;
