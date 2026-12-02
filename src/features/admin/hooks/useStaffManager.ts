import { useState, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import {
  useCustomers,
  useUserRoles,
  logActivity,
} from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const useStaffManager = () => {
  const { user } = useAuth();
  const { data: customers, refetch: refetchCustomers } = useCustomers();
  const { data: userRoles, refetch: refetchRoles } = useUserRoles();

  const [searchStaff, setSearchStaff] = useState("");
  const [newAdminUserId, setNewAdminUserId] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<"admin" | "moderator">("admin");
  const [addAdminDialogOpen, setAddAdminDialogOpen] = useState(false);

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

  return {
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
  };
};
