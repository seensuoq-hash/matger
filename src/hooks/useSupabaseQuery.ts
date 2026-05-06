import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Database } from "@/integrations/supabase/types";

type Tables = Database["public"]["Tables"];
type TableName = keyof Tables;

// Products
export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

// Categories
export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });
}

// Orders
export function useOrders() {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

// Order Items
export function useOrderItems(orderId: string) {
  return useQuery({
    queryKey: ["order_items", orderId],
    queryFn: async () => {
      const { data, error } = await supabase.from("order_items").select("*").eq("order_id", orderId);
      if (error) throw error;
      return data;
    },
    enabled: !!orderId,
  });
}

// Customers (profiles)
export function useCustomers() {
  return useQuery({
    queryKey: ["profiles"],
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

// Coupons
export function useCoupons() {
  return useQuery({
    queryKey: ["coupons"],
    queryFn: async () => {
      const { data, error } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

// Delivery Zones
export function useDeliveryZones() {
  return useQuery({
    queryKey: ["delivery_zones"],
    queryFn: async () => {
      const { data, error } = await supabase.from("delivery_zones").select("*").order("city");
      if (error) throw error;
      return data;
    },
  });
}

// Returns
export function useReturns() {
  return useQuery({
    queryKey: ["returns"],
    queryFn: async () => {
      const { data, error } = await supabase.from("returns").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

// Notifications
export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const { data, error } = await supabase.from("notifications").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

// Activity Log
export function useActivityLog() {
  return useQuery({
    queryKey: ["activity_log"],
    queryFn: async () => {
      const { data, error } = await supabase.from("activity_log").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

// Wishlist
export function useWishlist(userId?: string) {
  return useQuery({
    queryKey: ["wishlist", userId],
    queryFn: async () => {
      const { data, error } = await supabase.from("wishlist").select("*, products(*)").eq("user_id", userId!);
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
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

// ===== MUTATIONS =====

export function useInsertMutation(table: TableName, options?: { successMessage?: string; invalidateKeys?: string[] }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (row: Tables[typeof table]["Insert"]) => {
      const { data, error } = await supabase.from(table).insert(row as any).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      options?.invalidateKeys?.forEach(k => queryClient.invalidateQueries({ queryKey: [k] }));
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}

export function useUpdateMutation(table: TableName, options?: { successMessage?: string; invalidateKeys?: string[] }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: string } & Record<string, any>) => {
      const { data, error } = await supabase.from(table).update(updates as any).eq("id", id as any).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      options?.invalidateKeys?.forEach(k => queryClient.invalidateQueries({ queryKey: [k] }));
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}

export function useDeleteMutation(table: TableName, options?: { successMessage?: string }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table).delete().eq("id", id as any);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}

// Log activity helper
export async function logActivity(action: string, category: string, details: string) {
  await supabase.from("activity_log").insert({ action, category, details });
}
