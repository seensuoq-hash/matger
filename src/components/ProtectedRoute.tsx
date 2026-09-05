import { Navigate, useLocation } from "react-router-dom";
import { ReactElement } from "react";
import { useAuth, useIsSuperAdmin } from "@/contexts/AuthContext";
import { useFeatureFlag } from "@/hooks/useFeatureFlags";
import { MaintenanceScreen } from "./MaintenanceGuard";

interface Props {
  children: ReactElement | ReactElement[];
  requireAdmin?: boolean;
  requireSuperAdmin?: boolean;
  requireStaff?: boolean;
}

const ProtectedRoute = ({
  children,
  requireAdmin = false,
  requireSuperAdmin = false,
  requireStaff = false,
}: Props) => {
  const { user, loading, isAdmin, isModerator } = useAuth();
  const effectiveSuperAdmin = useIsSuperAdmin();
  const location = useLocation();
  const maintenanceMode = useFeatureFlag("maintenance_mode");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location.pathname + location.search }} replace />;
  }

  const effectiveAdmin = isAdmin || effectiveSuperAdmin;
  // Staff = admin OR moderator
  const effectiveStaff = isAdmin || isModerator || effectiveSuperAdmin;

  // Super admin routes - require super admin role (strictest)
  if (requireSuperAdmin) {
    if (!effectiveSuperAdmin) return <Navigate to="/admin" replace />;
    return <>{children}</>;
  }

  // Admin-only routes - require admin role
  if (requireAdmin) {
    if (!effectiveAdmin) return <Navigate to="/" replace />;
    return <>{children}</>;
  }

  // Staff routes (admin OR moderator) - bypass maintenance
  if (requireStaff) {
    if (!effectiveStaff) return <Navigate to="/" replace />;
    return <>{children}</>;
  }

  // Maintenance mode blocks non-admin users from non-essential routes
  if (maintenanceMode && !effectiveAdmin) {
    const allowedPaths = ["/auth", "/admin"];
    if (!allowedPaths.some((p) => location.pathname.startsWith(p))) {
      return <MaintenanceScreen />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;