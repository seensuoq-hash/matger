import { useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { logActivity } from "@/hooks/useSupabaseQuery";
import { toast } from "sonner";

export const useSuperAdminAudit = (
  activityLogs: any[] | undefined,
  auditSearch: string,
  auditCategory: string
) => {
  const sensitiveLogs = useMemo(() => {
    return (activityLogs || []).filter((l: any) =>
      ["تعديل", "حذف", "ترقية", "صلاحيات", "سحب", "سعر", "مرتجع", "أمان"].some(
        (kw) => (l.action || "").includes(kw) || (l.category || "").includes(kw)
      )
    );
  }, [activityLogs]);

  const auditCategories = useMemo(() => {
    const set = new Set<string>();
    sensitiveLogs.forEach((l: any) => {
      if (l.category) set.add(String(l.category));
    });
    return Array.from(set);
  }, [sensitiveLogs]);

  const filteredAuditLogs = useMemo(() => {
    const term = auditSearch.trim().toLowerCase();
    return sensitiveLogs.filter((l: any) => {
      if (auditCategory !== "all" && String(l.category) !== auditCategory) return false;
      if (!term) return true;
      return (
        (l.action || "").toLowerCase().includes(term) ||
        (l.category || "").toLowerCase().includes(term) ||
        (l.details || "").toLowerCase().includes(term) ||
        (l.actor_email || "").toLowerCase().includes(term)
      );
    });
  }, [sensitiveLogs, auditSearch, auditCategory]);

  return { sensitiveLogs, auditCategories, filteredAuditLogs };
};

export const handleSignOutGlobal = async () => {
  if (!confirm("هل تريد إنهاء جميع جلساتك وإنهاء جلسة العمل الحالية؟")) return;
  try {
    await supabase.auth.signOut({ scope: "global" });
    await logActivity("تسجيل خروج أمني", "الأمان والصلاحيات", "إنهاء جميع الجلسات بواسطة المدير");
    toast.success("تم إنهاء جميع الجلسات");
  } catch {
    toast.error("فشل إنهاء الجلسات");
  }
};
