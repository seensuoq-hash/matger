import { useState, useMemo } from "react";
import {
  useOrders,
  useProducts,
  useActivityLog,
  useExchangeRates,
  useUpdateMutation,
  logActivity,
} from "@/hooks/useSupabaseQuery";
import { toast } from "sonner";
import { useStaffManager } from "./useStaffManager";
import { useSystemFeatureFlags } from "./useSystemFeatureFlags";

export const useSuperAdminManager = () => {
  const {
    user,
    customers,
    staffList,
    filteredStaff,
    candidates,
    searchStaff,
    setSearchStaff,
    newAdminUserId,
    setNewAdminUserId,
    newAdminRole,
    setNewAdminRole,
    addAdminDialogOpen,
    setAddAdminDialogOpen,
    refetchCustomers,
    refetchRoles,
    handleAssignRole,
    handleRevokeRole,
    handleChangeRole,
  } = useStaffManager();
  const { flags, handleToggleFlag } = useSystemFeatureFlags();

  const { data: orders } = useOrders();
  const { data: products } = useProducts();
  const { data: activityLogs } = useActivityLog();
  const { data: exchangeRates, refetch: refetchRates } = useExchangeRates();

  const updateRate = useUpdateMutation("exchange_rates", {
    successMessage: "تم تحديث سعر الصرف بنجاح",
    invalidateKeys: ["exchange_rates"],
  });

  const [activeTab, setActiveTab] = useState("staff");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Audit log filtering state
  const [auditSearch, setAuditSearch] = useState("");
  const [auditCategory, setAuditCategory] = useState<string>("all");

  // Update exchange rate
  const handleUpdateRate = async (rateId: string, newRate: number, currencyCode: string) => {
    if (isNaN(newRate) || newRate <= 0) {
      toast.error("يرجى إدخال سعر صرف صحيح");
      return;
    }
    await updateRate.mutateAsync({
      id: rateId,
      rate: newRate,
      updated_at: new Date().toISOString(),
    });
    await logActivity(
      "تعديل سعر الصرف",
      "محرك المالية",
      `تم تعديل سعر صرف ${currencyCode} إلى ${newRate}`
    );
    refetchRates();
  };

  // Refresh all data
  const handleRefreshAll = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        refetchCustomers(),
        refetchRoles(),
        refetchRates(),
      ]);
      toast.success("تم تحديث كافة بيانات النظام وقواعد البيانات");
    } finally {
      setIsRefreshing(false);
    }
  };

  // Filtered audit logs
  const filteredLogs = useMemo(() => {
    let logs = activityLogs || [];
    if (auditCategory !== "all") {
      logs = logs.filter((l: any) => l.category === auditCategory);
    }
    if (auditSearch.trim()) {
      const q = auditSearch.toLowerCase();
      logs = logs.filter(
        (l: any) =>
          (l.action || "").toLowerCase().includes(q) ||
          (l.user_name || "").toLowerCase().includes(q) ||
          (l.details || "").toLowerCase().includes(q)
      );
    }
    return logs;
  }, [activityLogs, auditCategory, auditSearch]);

  const auditCategories = useMemo(() => {
    const cats = new Set<string>();
    (activityLogs || []).forEach((l: any) => {
      if (l.category) cats.add(l.category);
    });
    return Array.from(cats);
  }, [activityLogs]);

  return {
    user,
    customers,
    orders,
    products,
    exchangeRates,
    activityLogs,
    staffList,
    filteredStaff,
    candidates,
    flags,
    activeTab,
    setActiveTab,
    searchStaff,
    setSearchStaff,
    newAdminUserId,
    setNewAdminUserId,
    newAdminRole,
    setNewAdminRole,
    addAdminDialogOpen,
    setAddAdminDialogOpen,
    isRefreshing,
    auditSearch,
    setAuditSearch,
    auditCategory,
    setAuditCategory,
    filteredLogs,
    auditCategories,
    handleToggleFlag,
    handleAssignRole,
    handleRevokeRole,
    handleChangeRole,
    handleUpdateRate,
    handleRefreshAll,
  };
};
