import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { RefreshCw } from "lucide-react";

import SuperAdminHeader from "../components/superadmin/SuperAdminHeader";
import SuperAdminKpiCards from "../components/superadmin/SuperAdminKpiCards";
import StaffManagementTab from "../components/superadmin/StaffManagementTab";
import FeatureFlagsTab from "../components/superadmin/FeatureFlagsTab";
import InfrastructureTab from "../components/superadmin/InfrastructureTab";
import FinanceEngineTab from "../components/superadmin/FinanceEngineTab";
import SecurityAuditTab from "../components/superadmin/SecurityAuditTab";
import AuditLogViewerTab from "../components/superadmin/AuditLogViewerTab";
import { SuperAdminTabsNav } from "../components/superadmin/SuperAdminTabsNav";
import { useSuperAdminManager } from "../hooks/useSuperAdminManager";
import { useSuperAdminAudit, handleSignOutGlobal } from "../hooks/useSuperAdminAudit";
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

  const { sensitiveLogs, auditCategories, filteredAuditLogs } = useSuperAdminAudit(
    activityLogs,
    auditSearch,
    auditCategory
  );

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
          <SuperAdminTabsNav />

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
