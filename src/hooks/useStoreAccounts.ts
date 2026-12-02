import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { StoreAccount } from "@/data/yemenData";

const KEY = "store_accounts";

// Store transfer accounts are managed by admins and stored in store_settings
// under the "store_accounts" key. There are no hardcoded defaults: when
// nothing is configured the list is empty and the UI shows a notice instead
// of placeholder account names or phone numbers.
export function useStoreAccounts() {
  return useQuery({
    queryKey: [KEY],
    queryFn: async (): Promise<StoreAccount[]> => {
      const { data, error } = await supabase
        .from("store_settings")
        .select("value")
        .eq("key", KEY)
        .maybeSingle();
      if (error) return [];
      const v = data?.value;
      return Array.isArray(v) ? (v as unknown as StoreAccount[]) : [];
    },
    staleTime: 60_000,
  });
}

export function useSaveStoreAccounts() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (accounts: StoreAccount[]) => {
      const { error } = await supabase
        .from("store_settings")
        .upsert({ key: KEY, value: accounts as unknown as Record<string, never> as never }, { onConflict: "key" });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [KEY] });
    },
  });
}
