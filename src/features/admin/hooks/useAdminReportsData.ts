import { useState, useMemo } from "react";
import { useAdminDashboardMetrics, useOrders, useCustomers } from "@/hooks/useSupabaseQuery";
import { csvEscape } from "../components/orders/OrderTypes";
import { toast } from "sonner";

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "hsl(var(--warning))",
  "hsl(var(--destructive))",
  "hsl(var(--muted-foreground))",
];

const ARABIC_MONTHS = [
  "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
  "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
];

const exportCSV = (data: Record<string, any>[], filename: string) => {
  if (!data.length) {
    throw new Error("لا توجد بيانات للتصدير");
  }
  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(","),
    ...data.map((row) => headers.map((h) => csvEscape(row[h])).join(",")),
  ].join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = `${filename}-${new Date().toISOString().split("T")[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const useAdminReportsData = () => {
  const [period, setPeriod] = useState("monthly");
  const { data: metrics } = useAdminDashboardMetrics();
  const { data: orders } = useOrders();
  const { data: customers } = useCustomers();

  // Weekly data computed from real orders or metrics
  const weeklyData = useMemo(() => {
    if (metrics?.sales_by_day && metrics.sales_by_day.length > 0) {
      return metrics.sales_by_day.map((d) => ({
        label: d.day_name?.trim() || d.date,
        revenue: Number(d.sales || 0),
        orders: d.orders_count || 0,
      }));
    }

    const daysArabic = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    const last7Days: { label: string; revenue: number; orders: number }[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const dayName = daysArabic[d.getDay()];
      const dateStr = d.toISOString().split("T")[0];
      const dayOrders = (orders || []).filter(
        (o) => o.created_at?.startsWith(dateStr) && o.status !== "ملغي"
      );
      const dayRev = dayOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
      last7Days.push({ label: dayName, revenue: dayRev, orders: dayOrders.length });
    }
    return last7Days;
  }, [metrics, orders]);

  // Monthly data computed from real orders
  const monthlyData = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const currentMonthIndex = new Date().getMonth();
    const months = [];
    for (let i = 0; i <= Math.min(currentMonthIndex, 11); i++) {
      const monthStr = String(i + 1).padStart(2, "0");
      const monthPrefix = `${currentYear}-${monthStr}`;
      const monthOrders = (orders || []).filter(
        (o) => o.created_at?.startsWith(monthPrefix) && o.status !== "ملغي"
      );
      const rev = monthOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
      months.push({
        label: ARABIC_MONTHS[i],
        revenue: rev,
        orders: monthOrders.length,
      });
    }
    return months;
  }, [orders]);

  // Yearly data computed from real orders
  const yearlyData = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const yearsMap: Record<string, { revenue: number; orders: number }> = {};
    yearsMap[String(currentYear)] = { revenue: 0, orders: 0 };

    (orders || []).forEach((o) => {
      if (o.status === "ملغي" || !o.created_at) return;
      const year = o.created_at.split("-")[0];
      if (!yearsMap[year]) {
        yearsMap[year] = { revenue: 0, orders: 0 };
      }
      yearsMap[year].revenue += Number(o.total || 0);
      yearsMap[year].orders += 1;
    });

    return Object.entries(yearsMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([year, val]) => ({
        label: year,
        revenue: val.revenue,
        orders: val.orders,
      }));
  }, [orders]);

  // Region sales computed from real orders
  const regionSales = useMemo(() => {
    if (metrics?.sales_by_city && metrics.sales_by_city.length > 0) {
      const totalRev =
        metrics.sales_by_city.reduce((sum, c) => sum + Number(c.revenue || 0), 0) || 1;
      return metrics.sales_by_city.map((c, i) => ({
        region: c.city || "أخرى",
        value: Math.round((Number(c.revenue || 0) / totalRev) * 100),
        color: COLORS[i % COLORS.length],
      }));
    }

    const cityMap: Record<string, number> = {};
    let totalRev = 0;
    (orders || []).forEach((o) => {
      if (o.status === "ملغي") return;
      const city = o.city?.trim() || "غير محدد";
      const val = Number(o.total || 0);
      cityMap[city] = (cityMap[city] || 0) + val;
      totalRev += val;
    });

    if (totalRev === 0 || Object.keys(cityMap).length === 0) {
      return [];
    }

    return Object.entries(cityMap).map(([region, rev], i) => ({
      region,
      value: Math.round((rev / totalRev) * 100),
      color: COLORS[i % COLORS.length],
    }));
  }, [metrics, orders]);

  // Customer type revenue computed from real orders
  const customerTypeRevenue = useMemo(() => {
    const typeMap: Record<string, number> = {
      تجزئة: 0,
      ورش: 0,
      حكومي: 0,
      جملة: 0,
    };

    const typeTranslations: Record<string, string> = {
      retail: "تجزئة",
      workshop: "ورش",
      government: "حكومي",
      wholesale: "جملة",
      عادي: "تجزئة",
      ورشة: "ورش",
    };

    (orders || []).forEach((o) => {
      if (o.status === "ملغي") return;
      const t = typeTranslations[o.customer_type] || o.customer_type || "تجزئة";
      typeMap[t] = (typeMap[t] || 0) + Number(o.total || 0);
    });

    return Object.entries(typeMap).map(([type, revenue], i) => ({
      type,
      revenue,
      color: COLORS[i % COLORS.length],
    }));
  }, [orders]);

  // Top products from metrics or real order items
  const topProducts = useMemo(() => {
    if (metrics?.top_products && metrics.top_products.length > 0) {
      return metrics.top_products.map((p) => ({
        name: p.product_name,
        sold: p.total_sold,
        revenue: Number(p.revenue),
      }));
    }
    return [];
  }, [metrics]);

  const dataSets = useMemo(
    () => ({
      weekly: weeklyData,
      monthly: monthlyData,
      yearly: yearlyData,
    }),
    [weeklyData, monthlyData, yearlyData]
  );

  const currentData = dataSets[period as keyof typeof dataSets] || monthlyData;
  const totalRevenue = useMemo(() => currentData.reduce((acc, curr) => acc + curr.revenue, 0), [currentData]);
  const totalOrders = useMemo(() => currentData.reduce((acc, curr) => acc + curr.orders, 0), [currentData]);

  const handleExport = (type: string) => {
    try {
      if (type === "sales") {
        exportCSV(currentData, `تقرير_المبيعات_${period}`);
      } else if (type === "products") {
        exportCSV(topProducts, "تقرير_المنتجات_الأكثر_مبيعا");
      } else if (type === "regions") {
        exportCSV(regionSales, "تقرير_المبيعات_حسب_المناطق");
      } else if (type === "customers") {
        exportCSV(customerTypeRevenue, "تقرير_المبيعات_حسب_فئات_العملاء");
      }
      toast.success("تم تصدير التقرير بنجاح");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "حدث خطأ أثناء التصدير";
      toast.error(msg);
    }
  };

  return {
    period,
    setPeriod,
    currentData,
    totalRevenue,
    totalOrders,
    regionSales,
    customerTypeRevenue,
    topProducts,
    handleExport,
  };
};
