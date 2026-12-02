import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// Customers (profiles)
export function useCustomers() {
  return useQuery({
    queryKey: ["profiles"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });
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
      const { data, error } = await supabase
        .from("wishlist")
        .select("*, products(*)")
        .eq("user_id", userId!);
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });
}

// User Addresses
export function useUserAddresses(userId?: string) {
  return useQuery({
    queryKey: ["user_addresses", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_addresses")
        .select("*")
        .eq("user_id", userId!)
        .order("is_default", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });
}

// User Vehicles (Garage)
export function useUserVehicles(userId?: string) {
  return useQuery({
    queryKey: ["user_vehicles", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_vehicles")
        .select("*")
        .eq("user_id", userId!)
        .order("is_primary", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });
}

// Support Messages
export function useSupportMessages(userId?: string) {
  return useQuery({
    queryKey: ["support_messages", userId],
    queryFn: async () => {
      let query = supabase
        .from("support_messages")
        .select("*")
        .order("created_at", { ascending: true });
      if (userId) query = query.eq("user_id", userId);
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });
}
