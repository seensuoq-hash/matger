import { ReactNode, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { useOrders, useReturns, useQuoteRequests } from "@/hooks/useSupabaseQuery";
import AdminSidebarNav from "./layout/AdminSidebarNav";
import AdminTopHeader from "./layout/AdminTopHeader";

const AdminLayout = ({ children }: { children: ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { user, signOut, isAdmin, isSuperAdmin } = useAuth();
  const initial = (user?.user_metadata?.full_name || user?.email || "م").charAt(0).toUpperCase();

  const { data: orders } = useOrders();
  const { data: returns } = useReturns();
  const { data: quotes } = useQuoteRequests();

  const pendingOrders = (orders || []).filter((o: { status: string }) => o.status === "جديد").length;
  const pendingReturns = (returns || []).filter((r: { status: string }) => r.status === "جديد").length;
  const pendingQuotes = (quotes || []).filter((q: { status: string }) => q.status === "جديد").length;

  // Staff = admin OR moderator. Admin = admin only. SuperAdmin = super_admin only.
  const isStaff = isAdmin || isSuperAdmin;
  const isAdminOnly = isAdmin && !isSuperAdmin;
  const isSuperOnly = isSuperAdmin;

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/auth");
    } catch (err) {
      console.error("Sign out failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-background flex" dir="rtl">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar - Mobile */}
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-64 bg-card border-l border-border shadow-xl transition-transform lg:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <AdminSidebarNav
          collapsed={false}
          setCollapsed={setCollapsed}
          onNavigateCloseMobile={() => setMobileOpen(false)}
          isStaff={isStaff}
          isAdminOnly={isAdminOnly}
          isSuperOnly={isSuperOnly}
          pendingOrders={pendingOrders}
          pendingReturns={pendingReturns}
          pendingQuotes={pendingQuotes}
        />
      </aside>

      {/* Sidebar - Desktop */}
      <aside
        className={cn(
          "hidden lg:flex flex-col bg-card border-l border-border shadow-sm transition-all relative",
          collapsed ? "w-14" : "w-52"
        )}
      >
        <AdminSidebarNav
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          onNavigateCloseMobile={() => setMobileOpen(false)}
          isStaff={isStaff}
          isAdminOnly={isAdminOnly}
          isSuperOnly={isSuperOnly}
          pendingOrders={pendingOrders}
          pendingReturns={pendingReturns}
          pendingQuotes={pendingQuotes}
        />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopHeader
          onOpenMobile={() => setMobileOpen(true)}
          pendingCount={pendingOrders + pendingReturns + pendingQuotes}
          userEmail={user?.email}
          userInitial={initial}
          onSignOut={handleSignOut}
        />

        {/* Page content */}
        <main className="flex-1 p-2.5 md:p-4 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;