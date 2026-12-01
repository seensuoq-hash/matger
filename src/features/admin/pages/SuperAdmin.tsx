import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Sliders, Cpu, DollarSign, Shield, Activity, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { logActivity } from "@/hooks/useSupabaseQuery";
import { toast } from "sonner";

import SuperAdminHeader from "../components/superadmin/SuperAdminHeader";
import SuperAdminKpiCards from "../components/superadmin/SuperAdminKpiCards";
import StaffManagementTab from "../components/superadmin/StaffManagementTab";
import FeatureFlagsTab from "../components/superadmin/FeatureFlagsTab";
import InfrastructureTab from "../components/superadmin/InfrastructureTab";
import FinanceEngineTab from "../components/superadmin/FinanceEngineTab";
import SecurityAuditTab from "../components/superadmin/SecurityAuditTab";
import AuditLogViewerTab from "../components/superadmin/AuditLogViewerTab";
import { useSuperAdminManager } from "../hooks/useSuperAdminManager";
import { exportSuperAdminData } from "../utils/superAdminDataExport";

const SuperAdmin = () => {
  const navigate = useNavigate();
  const {
    user,
    customers,
    orders,
    products,
    userRolesCount,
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
    handleToggleFlag,
    handleAssignRole,
    handleRevokeRole,
    handleChangeRole,
    handleUpdateRate,
    handleRefreshAll,
  } = useSuperAdminManager() as any;

  // Key system metrics
  const totalVolume = useMemo(() => {
    return (orders || []).reduce((sum: number, o: any) => sum + Number(o.total || 0), 0);
  }, [orders]);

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

  const handleSignOutGlobal = async () => {
    if (!confirm("هل تريد إنهاء جميع جلساتك وإنهاء جلسة العمل الحالية؟")) return;
    try {
      await supabase.auth.signOut({ scope: "global" });
      await logActivity("تسجيل خروج أمني", "الأمان والصلاحيات", "إنهاء جميع الجلسات بواسطة المدير");
      toast.success("تم إنهاء جميع الجلسات");
    } catch {
      toast.error("فشل إنهاء الجلسات");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-4 md:space-y-6 pb-12" dir="rtl">
        {/* Initial Loading State */}
        {(!customers || !orders || !products) && (
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-300 flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            جاري تحميل البيانات من Supabase...
          </div>
        )}

        {/* Top Header Banner */}
        <SuperAdminHeader
          isRefreshing={isRefreshing}
          onRefreshAll={handleRefreshAll}
          maintenanceMode={flags.maintenanceMode}
        />

        {/* Executive KPI Cards */}
        <SuperAdminKpiCards
          totalVolume={totalVolume}
          staffCount={staffList.length}
          sensitiveLogsCount={sensitiveLogs.length}
        />

        {/* Main Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="bg-muted/60 p-1 rounded-2xl border border-border/70 grid grid-cols-2 sm:flex sm:flex-wrap h-auto gap-1">
            <TabsTrigger value="staff" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
              <Users className="w-4 h-4" />
              فريق العمل والصلاحيات
            </TabsTrigger>
            <TabsTrigger value="flags" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
              <Sliders className="w-4 h-4" />
              مفاتيح ميزات المنصة
            </TabsTrigger>
            <TabsTrigger value="infrastructure" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
              <Cpu className="w-4 h-4" />
              البنية التحتية والنسخ الاحتياطي
            </TabsTrigger>
            <TabsTrigger value="finance" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
              <DollarSign className="w-4 h-4" />
              المحرك المالي والصرف
            </TabsTrigger>
            <TabsTrigger value="security" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
              <Shield className="w-4 h-4" />
              الأمان والحسابات
            </TabsTrigger>
            <TabsTrigger value="audit" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
              <Activity className="w-4 h-4" />
              سجل العمليات الحساسة
            </TabsTrigger>
          </TabsList>

          <TabsContent value="staff" className="space-y-4 mt-0">
            <StaffManagementTab
              filteredStaff={filteredStaff}
              searchStaff={searchStaff}
              onSearchStaffChange={setSearchStaff}
              candidates={candidates}
              newAdminUserId={newAdminUserId}
              onNewAdminUserIdChange={setNewAdminUserId}
              newAdminRole={newAdminRole}
              onNewAdminRoleChange={setNewAdminRole}
              addAdminDialogOpen={addAdminDialogOpen}
              onAddAdminDialogOpenChange={setAddAdminDialogOpen}
              onAssignRole={handleAssignRole}
              onRevokeRole={handleRevokeRole}
              onChangeRole={handleChangeRole}
              currentUserId={user?.id}
            />
          </TabsContent>

          <TabsContent value="flags" className="space-y-4 mt-0">
            <FeatureFlagsTab flags={flags} onToggleFlag={handleToggleFlag} />
          </TabsContent>

          <TabsContent value="infrastructure" className="space-y-4 mt-0">
            <InfrastructureTab
              productsCount={(products || []).length}
              ordersCount={(orders || []).length}
              customersCount={(customers || []).length}
              userRolesCount={userRolesCount || (staffList || []).length}
              activityLogsCount={(activityLogs || []).length}
              onExportData={exportSuperAdminData}
              productsData={products || []}
              ordersData={orders || []}
              customersData={customers || []}
            />
          </TabsContent>

          <TabsContent value="finance" className="space-y-4 mt-0">
            <FinanceEngineTab
              exchangeRates={exchangeRates || []}
              onUpdateRate={(id: string, code: string, rate: number) =>
                handleUpdateRate(id, rate, code)
              }
            />
          </TabsContent>

          <TabsContent value="security" className="space-y-4 mt-0">
            <SecurityAuditTab user={user} onSignOutGlobal={handleSignOutGlobal} />
          </TabsContent>

          <TabsContent value="audit" className="space-y-4 mt-0">
            <AuditLogViewerTab
              filteredAuditLogs={filteredAuditLogs}
              sensitiveLogsCount={sensitiveLogs.length}
              auditSearch={auditSearch}
              onAuditSearchChange={setAuditSearch}
              auditCategory={auditCategory}
              onAuditCategoryChange={setAuditCategory}
              auditCategories={auditCategories}
              onNavigateFullLog={() => navigate("/admin/activity")}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default SuperAdmin;
