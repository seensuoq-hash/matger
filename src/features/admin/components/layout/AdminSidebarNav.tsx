import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Truck,
  RotateCcw,
  Settings,
  BarChart3,
  ChevronRight,
  Megaphone,
  Tag,
  FolderOpen,
  Boxes,
  Activity,
  FileText,
  Crown,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface AdminSidebarNavProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  onNavigateCloseMobile: () => void;
  isStaff: boolean;
  isAdminOnly: boolean;
  isSuperOnly: boolean;
  pendingOrders: number;
  pendingReturns: number;
  pendingQuotes: number;
}

export const AdminSidebarNav = ({
  collapsed,
  setCollapsed,
  onNavigateCloseMobile,
  isStaff,
  isAdminOnly,
  isSuperOnly,
  pendingOrders,
  pendingReturns,
  pendingQuotes,
}: AdminSidebarNavProps) => {
  const navItems = [
    { to: "/admin", icon: LayoutDashboard, label: "لوحة التحكم", end: true, staff: true },
    { to: "/admin/products", icon: Package, label: "المنتجات", staff: true },
    { to: "/admin/inventory", icon: Boxes, label: "المخزون", adminOnly: true },
    { to: "/admin/categories", icon: FolderOpen, label: "الفئات", adminOnly: true },
    {
      to: "/admin/orders",
      icon: ShoppingCart,
      label: "الطلبات",
      badge: pendingOrders > 0 ? pendingOrders : undefined,
      staff: true,
    },
    {
      to: "/admin/quotes",
      icon: FileText,
      label: "طلبات التسعير",
      badge: pendingQuotes > 0 ? pendingQuotes : undefined,
      staff: true,
    },
    { to: "/admin/customers", icon: Users, label: "العملاء", staff: true },
    { to: "/admin/coupons", icon: Tag, label: "الكوبونات", adminOnly: true },
    { to: "/admin/delivery", icon: Truck, label: "التوصيل والعملات", staff: true },
    {
      to: "/admin/returns",
      icon: RotateCcw,
      label: "المرتجعات",
      badge: pendingReturns > 0 ? pendingReturns : undefined,
      staff: true,
    },
    { to: "/admin/notifications", icon: Megaphone, label: "الإشعارات", staff: true },
    { to: "/admin/reports", icon: BarChart3, label: "التقارير", adminOnly: true },
    { to: "/admin/activity", icon: Activity, label: "سجل النشاطات", adminOnly: true },
    { to: "/admin/settings", icon: Settings, label: "الإعدادات", adminOnly: true },
    { to: "/admin/super-admin", icon: Crown, label: "المدير العام (Super Admin)", superOnly: true },
  ];

  const visibleNavItems = navItems.filter((item) => {
    if (item.superOnly) return isSuperOnly;
    if (item.adminOnly) return isAdminOnly;
    if (item.staff) return isStaff;
    return isStaff;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="h-12 flex items-center justify-center border-b border-border px-3">
        {collapsed ? (
          <span className="text-lg font-bold text-primary">⚙️</span>
        ) : (
          <div className="flex items-center gap-1.5">
            <span className="text-base">⚙️</span>
            <span className="font-bold text-primary text-xs">لوحة التحكم</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 space-y-0.5 px-2 overflow-y-auto">
        {visibleNavItems.map(({ to, icon: Icon, label, end, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigateCloseMobile}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all relative",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )
            }
            title={collapsed ? label : undefined}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="flex-1 text-right">{label}</span>}
            {!collapsed && badge && (
              <Badge
                variant="destructive"
                className="text-[9px] h-4 min-w-4 flex items-center justify-center px-1"
              >
                {badge}
              </Badge>
            )}
            {collapsed && badge && (
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-destructive" />
            )}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle (desktop) */}
      <div className="hidden lg:flex border-t border-border p-2">
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4 rotate-180" />
          )}
        </Button>
      </div>

      {/* Back to store */}
      <div className="border-t border-border p-3">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <Home className="h-4 w-4" />
          {!collapsed && <span>العودة إلى المتجر</span>}
        </NavLink>
      </div>
    </div>
  );
};

export default AdminSidebarNav;
