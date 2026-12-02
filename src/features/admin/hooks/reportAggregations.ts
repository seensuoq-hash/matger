import { COLORS, ARABIC_MONTHS } from "./reportUtils";

// Weekly data computed from real orders or metrics
export const computeWeeklyData = (metrics: any, orders: any[] | undefined) => {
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
};

// Monthly data computed from real orders
export const computeMonthlyData = (orders: any[] | undefined) => {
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
};

// Yearly data computed from real orders
export const computeYearlyData = (orders: any[] | undefined) => {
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
};

// Region sales computed from real orders
export const computeRegionSales = (metrics: any, orders: any[] | undefined) => {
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
};

// Customer type revenue computed from real orders
export const computeCustomerTypeRevenue = (orders: any[] | undefined) => {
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
};

// Top products from metrics or real order items
export const computeTopProducts = (metrics: any) => {
  if (metrics?.top_products && metrics.top_products.length > 0) {
    return metrics.top_products.map((p) => ({
      name: p.product_name,
      sold: p.total_sold,
      revenue: Number(p.revenue),
    }));
  }
  return [];
};
