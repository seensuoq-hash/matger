import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// Activity Log
export function useActivityLog() {
  return useQuery({
    queryKey: ["activity_log"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("activity_log")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

// User Roles
export function useUserRoles() {
  return useQuery({
    queryKey: ["user_roles"],
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("*");
      if (error) throw error;
      return data;
    },
  });
}

// Exchange Rates
export function useExchangeRates() {
  return useQuery({
    queryKey: ["exchange_rates"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("exchange_rates")
        .select("*")
        .order("code");
      if (error) throw error;
      return data;
    },
  });
}

// Inventory Movements
export function useInventoryMovements(productId?: string) {
  return useQuery({
    queryKey: ["inventory_movements", productId],
    queryFn: async () => {
      let query = supabase
        .from("inventory_movements")
        .select("*, products(name, sku)")
        .order("created_at", { ascending: false });
      if (productId) query = query.eq("product_id", productId);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}

// Store Settings
export function useStoreSettings() {
  return useQuery({
    queryKey: ["store_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("store_settings").select("*");
      if (error) throw error;
      return data;
    },
  });
}

// Admin Dashboard Real Metrics RPC
export function useAdminDashboardMetrics() {
  return useQuery({
    queryKey: ["admin_dashboard_metrics"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_admin_dashboard_metrics");
      if (error) throw error;
      return data as {
        total_revenue: number;
        total_orders: number;
        total_customers: number;
        total_products: number;
        sales_by_day: { date: string; day_name: string; sales: number; orders_count: number }[];
        top_products: { product_name: string; total_sold: number; revenue: number }[];
        orders_by_status: { status: string; count: number }[];
        sales_by_city: { city: string; orders_count: number; revenue: number }[];
      };
    },
  });
}
