import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type FeatureFlagKey =
  | "maintenance_mode"
  | "store_checkout"
  | "quote_requests"
  | "live_chat"
  | "workshop_registration"
  | "cash_on_delivery"
  | "bank_transfers";

export interface FeatureFlag {
  key: FeatureFlagKey;
  enabled: boolean;
}

const DEFAULT_FLAGS: Record<FeatureFlagKey, boolean> = {
  maintenance_mode: false,
  store_checkout: true,
  quote_requests: true,
  live_chat: true,
  workshop_registration: true,
  cash_on_delivery: true,
  bank_transfers: true,
};

export function useFeatureFlags() {
  return useQuery({
    queryKey: ["feature_flags"],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("system_feature_flags" as any)
          .select("key, value");

        if (error) return DEFAULT_FLAGS;

        const flags: Record<FeatureFlagKey, boolean> = { ...DEFAULT_FLAGS };
        (data || []).forEach((row: any) => {
          if (row.key in flags) {
            flags[row.key as FeatureFlagKey] = row.value?.enabled ?? DEFAULT_FLAGS[row.key as FeatureFlagKey];
          }
        });
        return flags;
      } catch {
        return DEFAULT_FLAGS;
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: false,
  });
}

export function useFeatureFlag(key: FeatureFlagKey) {
  const { data } = useFeatureFlags();
  return data?.[key] ?? DEFAULT_FLAGS[key];
}

export function useToggleFeatureFlag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ key, enabled }: { key: FeatureFlagKey; enabled: boolean }) => {
      const { error } = await supabase
        .from("system_feature_flags" as any)
        .upsert(
          { key, value: { enabled }, updated_at: new Date().toISOString() },
          { onConflict: "key" }
        );
      if (error) throw error;
      return { key, enabled };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feature_flags"] });
    },
  });
}

export function useFeatureFlagsRealtime() {
  const queryClient = useQueryClient();
  useEffect(() => {
    const channel = supabase
      .channel("schema-feature-flags-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "system_feature_flags" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["feature_flags"] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);
}