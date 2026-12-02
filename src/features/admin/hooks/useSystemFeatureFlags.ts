import { useState } from "react";
import { logActivity } from "@/hooks/useSupabaseQuery";
import { toast } from "sonner";
import { DEFAULT_FLAGS, FeatureFlags } from "../components/superadmin/FeatureFlagsTab";

export const useSystemFeatureFlags = () => {
  const [flags, setFlags] = useState<FeatureFlags>(() => {
    try {
      const saved = localStorage.getItem("system_feature_flags");
      return saved ? { ...DEFAULT_FLAGS, ...JSON.parse(saved) } : DEFAULT_FLAGS;
    } catch {
      return DEFAULT_FLAGS;
    }
  });

  const handleToggleFlag = (key: keyof FeatureFlags) => {
    setFlags((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      localStorage.setItem("system_feature_flags", JSON.stringify(updated));
      logActivity("تعديل إعدادات النظام", "المدير العام", `تم ${updated[key] ? "تفعيل" : "تعطيل"} ميزة (${key})`);
      toast.success(`تم تحديث حالة الميزة (${key})`);
      return updated;
    });
  };

  return { flags, handleToggleFlag };
};
