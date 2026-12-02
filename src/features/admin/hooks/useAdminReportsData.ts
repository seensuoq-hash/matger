import { useState, useMemo } from "react";
import { useAdminDashboardMetrics, useOrders, useCustomers } from "@/hooks/useSupabaseQuery";
import { toast } from "sonner";
import { exportCSV } from "./reportUtils";
import {
  computeWeeklyData,
  computeMonthlyData,
  computeYearlyData,
  computeRegionSales,
  computeCustomerTypeRevenue,
  computeTopProducts,
} from "./reportAggregations";

export const useAdminReportsData = () => {
  const [period, setPeriod] = useState("monthly");
  const { data: metrics } = useAdminDashboardMetrics();
  const { data: orders } = useOrders();
  const { data: customers } = useCustomers();

  const weeklyData = useMemo(() => computeWeeklyData(metrics, orders), [metrics, orders]);
  const monthlyData = useMemo(() => computeMonthlyData(orders), [orders]);
  const yearlyData = useMemo(() => computeYearlyData(orders), [orders]);
  const regionSales = useMemo(() => computeRegionSales(metrics, orders), [metrics, orders]);
  const customerTypeRevenue = useMemo(() => computeCustomerTypeRevenue(orders), [orders]);
  const topProducts = useMemo(() => computeTopProducts(metrics), [metrics]);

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
