import React, { useMemo } from "react";
import AdminLayout from "../components/AdminLayout";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingCart, Package, Users, DollarSign } from "lucide-react";
import {
  useOrders,
  useProducts,
  useCustomers,
  useAdminDashboardMetrics,
} from "@/hooks/useSupabaseQuery";

import AdminKpiGrid from "../components/dashboard/AdminKpiGrid";
import AdminWeeklySalesChart from "../components/dashboard/AdminWeeklySalesChart";
import AdminCategoryPieChart from "../components/dashboard/AdminCategoryPieChart";
import AdminMonthlyRevenueChart from "../components/dashboard/AdminMonthlyRevenueChart";
import AdminTopRatedProductsCard from "../components/dashboard/AdminTopRatedProductsCard";
import AdminRecentOrdersCard from "../components/dashboard/AdminRecentOrdersCard";

const CATEGORY_COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "hsl(var(--warning))",
  "hsl(var(--destructive))",
  "hsl(var(--muted-foreground))",
];

const ARABIC_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

const AdminDashboard: React.FC = () => {
  const { data: orders, isLoading: ordersLoading } = useOrders();
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: customers, isLoading: customersLoading } = useCustomers();
  const { data: metrics } = useAdminDashboardMetrics();

  const isLoading = ordersLoading || productsLoading || customersLoading;

  // Compute live 7-day sales from real orders or metrics
  const liveSalesData = useMemo(() => {
    if (metrics?.sales_by_day && metrics.sales_by_day.length > 0) {
      return metrics.sales_by_day.map((d) => ({
        day: d.day_name?.trim() || d.date,
        sales: Number(d.sales),
      }));
    }

    const daysArabic = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    const last7Days: { day: string; sales: number }[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const dayName = daysArabic[d.getDay()];
      const dateStr = d.toISOString().split("T")[0];
      const daySales = (orders || [])
        .filter((o) => o.created_at?.startsWith(dateStr) && o.status !== "ملغي")
        .reduce((sum, o) => sum + Number(o.total || 0), 0);
      last7Days.push({ day: dayName, sales: daySales });
    }
    return last7Days;
  }, [metrics, orders]);

  // Compute live monthly data for current year from real orders
  const liveMonthlyData = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const currentMonthIndex = new Date().getMonth();
    const months = [];
    for (let i = 0; i <= Math.min(currentMonthIndex, 11); i++) {
      const monthStr = String(i + 1).padStart(2, "0");
      const monthPrefix = `${currentYear}-${monthStr}`;
      const rev = (orders || [])
        .filter((o) => o.created_at?.startsWith(monthPrefix) && o.status !== "ملغي")
        .reduce((sum, o) => sum + Number(o.total || 0), 0);
      months.push({
        month: ARABIC_MONTHS[i],
        revenue: rev,
      });
    }
    return months;
  }, [orders]);

  // Compute real category breakdown from real products
  const liveCategoryData = useMemo(() => {
    if (!products || products.length === 0) return [];
    const counts: Record<string, number> = {};
    products.forEach((p) => {
      const cat = p.category || "أخرى";
      counts[cat] = (counts[cat] || 0) + 1;
    });
    const total = products.length;
    return Object.entries(counts).map(([name, count], i) => ({
      name,
      value: Math.round((count / total) * 100),
      count,
      color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
    }));
  }, [products]);

  const topRatedProducts = useMemo(() => {
    return [...(products || [])]
      .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
      .slice(0, 4);
  }, [products]);

  const kpis = useMemo(() => {
    const totalSales =
      metrics?.total_revenue ??
      (orders || [])
        .filter((o) => o.status !== "ملغي")
        .reduce((sum, o) => sum + Number(o.total || 0), 0);
    const totalOrders = metrics?.total_orders ?? (orders || []).length;
    const totalProducts = metrics?.total_products ?? (products || []).length;
    const totalCustomers = metrics?.total_customers ?? (customers || []).length;

    return [
      {
        label: "إجمالي المبيعات",
        value: `${totalSales.toLocaleString()} ر.س`,
        change: totalSales > 0 ? "مباشر" : "0 ر.س",
        up: totalSales > 0,
        icon: DollarSign,
        href: "/admin/reports",
      },
      {
        label: "الطلبات",
        value: `${totalOrders}`,
        change: totalOrders > 0 ? "نشط" : "لا يوجد",
        up: totalOrders > 0,
        icon: ShoppingCart,
        href: "/admin/orders",
      },
      {
        label: "العملاء",
        value: `${totalCustomers}`,
        change: totalCustomers > 0 ? "مسجل" : "لا يوجد",
        up: totalCustomers > 0,
        icon: Users,
        href: "/admin/customers",
      },
      {
        label: "المنتجات",
        value: `${totalProducts}`,
        change: totalProducts > 0 ? "في المخزون" : "فارغ",
        up: totalProducts > 0,
        icon: Package,
        href: "/admin/products",
      },
    ];
  }, [orders, products, customers, metrics]);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="space-y-4">
          <Skeleton className="h-8 w-48" />
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
          <Skeleton className="h-48" />
        </div>
      </AdminLayout>
    );
  }

  const recentOrders = (orders || []).slice(0, 5);

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-base font-bold text-foreground">لوحة التحكم</h1>
            <p className="text-[10px] text-muted-foreground">نظرة عامة على أداء المتجر</p>
          </div>
        </div>

        <AdminKpiGrid kpis={kpis} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <AdminWeeklySalesChart data={liveSalesData} />
          <AdminCategoryPieChart data={liveCategoryData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <AdminMonthlyRevenueChart data={liveMonthlyData} />
          <AdminTopRatedProductsCard products={topRatedProducts} />
        </div>

        <AdminRecentOrdersCard orders={recentOrders} />
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;