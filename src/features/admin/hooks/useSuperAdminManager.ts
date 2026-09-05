import { useState, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  useCustomers,
  useOrders,
  useProducts,
  useActivityLog,
  useUserRoles,
  useExchangeRates,
  useUpdateMutation,
  logActivity,
} from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { DEFAULT_FLAGS, FeatureFlags } from "../components/superadmin/FeatureFlagsTab";

export const useSuperAdminManager = () => {
  const { user } = useAuth();
  const { data: customers, refetch: refetchCustomers } = useCustomers();
  const { data: userRoles, refetch: refetchRoles } = useUserRoles();
  const { data: orders } = useOrders();
  const { data: products } = useProducts();
  const { data: activityLogs } = useActivityLog();
  const { data: exchangeRates, refetch: refetchRates } = useExchangeRates();

  const updateRate = useUpdateMutation("exchange_rates", {
    successMessage: "تم تحديث سعر الصرف بنجاح",
    invalidateKeys: ["exchange_rates"],
  });

  const [activeTab, setActiveTab] = useState("staff");
  const [searchStaff, setSearchStaff] = useState("");
  const [newAdminUserId, setNewAdminUserId] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<"admin" | "moderator">("admin");
  const [addAdminDialogOpen, setAddAdminDialogOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Audit log filtering state
  const [auditSearch, setAuditSearch] = useState("");
  const [auditCategory, setAuditCategory] = useState<string>("all");

  // Feature flags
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

  // Staff members mapped with role data
  const staffList = useMemo(() => {
    const rolesMap = new Map<string, string>();
    (userRoles || []).forEach((r: any) => {
      rolesMap.set(r.user_id, r.role);
    });

    const mapped = (customers || [])
      .filter((c: any) => rolesMap.has(c.id))
      .map((c: any) => ({
        ...c,
        role: rolesMap.get(c.id) || "user",
      }));

    return mapped.sort((a: any, b: any) => {
      const da = new Date(a.created_at || 0).getTime();
      const db = new Date(b.created_at || 0).getTime();
      return db - da;
    });
  }, [customers, userRoles]);

  const filteredStaff = useMemo(() => {
    if (!searchStaff.trim()) return staffList;
    const term = searchStaff.toLowerCase();
    return staffList.filter(
      (s: any) =>
        (s.full_name || "").toLowerCase().includes(term) ||
        (s.phone || "").includes(term) ||
        (s.id || "").includes(term)
    );
  }, [staffList, searchStaff]);

  // Candidates for adding as admin/moderator
  const candidates = useMemo(() => {
    const existingStaffIds = new Set(staffList.map((s: any) => s.id));
    return (customers || []).filter((c: any) => !existingStaffIds.has(c.id));
  }, [customers, staffList]);

  // Grant role
  const handleAssignRole = async () => {
    if (!newAdminUserId) {
      toast.error("يرجى اختيار المستخدم أولاً");
      return;
    }

    const { data: existing } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", newAdminUserId);

    const existingRoles = new Set((existing || []).map((r: any) => r.role));
    if (existingRoles.has(newAdminRole)) {
      toast.error("هذا المستخدم يمتلك هذه الرتبة بالفعل!");
      return;
    }

    const { error } = await supabase.from("user_roles").insert({
      user_id: newAdminUserId,
      role: newAdminRole,
    });

    if (error) {
      toast.error("فشل تعيين الصلاحية: " + error.message);
      return;
    }

    const targetUser = candidates.find((c: any) => c.id === newAdminUserId);
    await logActivity(
      "ترقية مستخدم",
      "المدير العام",
      `تمت ترقية ${targetUser?.full_name || newAdminUserId} لرتبة (${newAdminRole})`
    );

    toast.success(`تم منح صلاحية ${newAdminRole === "admin" ? "مدير" : "مشرف"} بنجاح`);
    setNewAdminUserId("");
    setAddAdminDialogOpen(false);
    refetchRoles();
  };

  // Revoke role
  const handleRevokeRole = async (targetUserId: string, targetName: string) => {
    if (targetUserId === user?.id) {
      toast.error("لا يمكنك سحب صلاحيات حسابك الخاص لمنع قفل النظام!");
      return;
    }

    const confirmed = window.confirm(`هل أنت متأكد من سحب كافة الصلاحيات الإدارية من: ${targetName}؟`);
    if (!confirmed) return;

    const { error } = await supabase
      .from("user_roles")
      .delete()
      .eq("user_id", targetUserId)
      .in("role", ["admin", "moderator"]);

    if (error) {
      toast.error("فشل سحب الصلاحيات: " + error.message);
      return;
    }

    await logActivity(
      "سحب صلاحية",
      "المدير العام",
      `تم سحب الصلاحيات الإدارية من ${targetName}`
    );

    toast.success(`تم سحب صلاحيات الإدارة من ${targetName}`);
    refetchRoles();
  };

  // Change role
  const handleChangeRole = async (targetUserId: string, newRole: "admin" | "moderator") => {
    if (targetUserId === user?.id) {
      toast.error("لا يمكنك تعديل صلاحيات حسابك الحالي!");
      return;
    }

    await supabase
      .from("user_roles")
      .delete()
      .eq("user_id", targetUserId)
      .in("role", ["admin", "moderator"]);

    const { error } = await supabase.from("user_roles").insert({
      user_id: targetUserId,
      role: newRole,
    });

    if (error) {
      toast.error("فشل تحديث الرتبة: " + error.message);
      return;
    }

    await logActivity(
      "تعديل رتبة مشرف",
      "المدير العام",
      `تم تغيير رتبة المستخدم إلى (${newRole})`
    );

    toast.success("تم تحديث الرتبة بنجاح");
    refetchRoles();
  };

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
