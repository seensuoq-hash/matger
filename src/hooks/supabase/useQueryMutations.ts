import { useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import type { Database } from "@/integrations/supabase/types";

export type Tables = Database["public"]["Tables"];
export type TableName = keyof Tables;

export function useInsertMutation(table: TableName, options?: { successMessage?: string; invalidateKeys?: string[] }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (row: Tables[typeof table]["Insert"]) => {
      const { data, error } = await supabase.from(table).insert(row as any).select().maybeSingle();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      options?.invalidateKeys?.forEach((k) => queryClient.invalidateQueries({ queryKey: [k] }));
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}

export function useUpdateMutation(table: TableName, options?: { successMessage?: string; invalidateKeys?: string[] }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: string } & Record<string, any>) => {
      const { data, error } = await supabase.from(table as any).update(updates as any).eq("id", id).select().maybeSingle();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      options?.invalidateKeys?.forEach((k) => queryClient.invalidateQueries({ queryKey: [k] }));
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}

export function useDeleteMutation(table: TableName, options?: { successMessage?: string }) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table as any).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [table] });
      if (options?.successMessage) toast.success(options.successMessage);
    },
    onError: (error: any) => toast.error(error.message || "حدث خطأ"),
  });
}

export async function logActivity(action: string, category: string, details: string) {
  try {
    const { data: userData } = await supabase.auth.getUser();
    const userId = userData?.user?.id ?? null;
    const userEmail = userData?.user?.email ?? null;
    await supabase.from("activity_log").insert({
      action,
      category,
      details,
      user_id: userId,
      actor_email: userEmail,
    } as any);
  } catch (err) {
    console.error("logActivity failed:", err);
  }
}
