import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Generic hook for fetching from any table
export function useSupabaseQuery<T>(
  table: string,
  options?: {
    select?: string;
    filter?: Record<string, any>;
    orderBy?: { column: string; ascending?: boolean };
    enabled?: boolean;
  }
) {
  return useQuery({
    queryKey: [table, options?.filter, options?.orderBy],
    queryFn: async () => {
      let query = supabase.from(table).select(options?.select || "*");
      if (options?.filter) {
        Object.entries(options.filter).forEach(([key, value]) => {
          query = query.eq(key, value);
        });
      }
      if (options?.orderBy) {
        query = query.order(options.orderBy.column, { ascending: options.orderBy.ascending ?? false });
      }
      const { data, error } = await query;
      if (error) throw error;
      return data as T[];
    },
    enabled: options?.enabled !== false,
  });
}

// Generic mutation for inserting
export function useSupabaseInsert<T>(table: string, options?: { successMessage?: string; invalidateKeys?: string[] }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (row: Partial<T>) => {
      const { data, error } = await supabase.from(table).insert(row as any).select().single();
      if (error) throw error;
      return data as T;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      options?.invalidateKeys?.forEach(k => queryClient.invalidateQueries({ queryKey: [k] }));
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}

// Generic mutation for updating
export function useSupabaseUpdate<T>(table: string, options?: { successMessage?: string; invalidateKeys?: string[] }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: string } & Partial<T>) => {
      const { data, error } = await supabase.from(table).update(updates as any).eq("id", id).select().single();
      if (error) throw error;
      return data as T;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      options?.invalidateKeys?.forEach(k => queryClient.invalidateQueries({ queryKey: [k] }));
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}

// Generic mutation for deleting
export function useSupabaseDelete(table: string, options?: { successMessage?: string }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}
