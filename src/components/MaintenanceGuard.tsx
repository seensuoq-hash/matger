import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth, isSuperAdminEmail } from "@/contexts/AuthContext";
import { useFeatureFlag } from "@/hooks/useFeatureFlags";
import { Wrench, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export const MaintenanceScreen = () => (
  <div className="min-h-screen flex items-center justify-center bg-background p-6" dir="rtl">
    <div className="text-center max-w-md w-full p-8 rounded-2xl border bg-card shadow-lg space-y-5">
      <div className="mx-auto w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
        <Wrench className="w-8 h-8 animate-pulse" />
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-foreground">المتجر تحت الصيانة والتطوير</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          نعتذر عن الإزعاج مؤقتاً. نقوم حالياً بإجراء تحديثات دورية وتحسينات لتقديم تجربة تسوق أفضل. سنعود للخدمة في أقرب وقت.
        </p>
      </div>
      <div className="pt-4 border-t flex flex-col items-center gap-3">
        <p className="text-xs text-muted-foreground">
          هل أنت مشرف بالنظام؟
        </p>
        <Button asChild variant="outline" size="sm" className="gap-2">
          <Link to="/auth">
            <Shield className="w-4 h-4" />
            دخول لوحة التحكم (للمدراء)
          </Link>
        </Button>
      </div>
    </div>
  </div>
);

export const MaintenanceGuard = ({ children }: { children: ReactNode }) => {
  const { user, loading, isAdmin, isSuperAdmin } = useAuth();
  const location = useLocation();
  const maintenanceMode = useFeatureFlag("maintenance_mode");

  if (loading) return <>{children}</>;

  const effectiveAdmin = user ? (isAdmin || isSuperAdmin || isSuperAdminEmail(user.email)) : false;

  if (maintenanceMode && !effectiveAdmin) {
    const isAllowed =
      location.pathname.startsWith("/auth") ||
      location.pathname.startsWith("/admin");
    if (!isAllowed) {
      return <MaintenanceScreen />;
    }
  }

  return <>{children}</>;
};

export default MaintenanceGuard;
