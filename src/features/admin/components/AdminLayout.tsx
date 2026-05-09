import { ReactNode, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Package, ShoppingCart, Users, Truck, RotateCcw,
  Settings, BarChart3, ChevronRight, ChevronLeft, Menu, Bell, Search, LogOut,
  Megaphone, Tag, FolderOpen, Boxes, Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/admin", icon: LayoutDashboard, label: "لوحة التحكم", end: true },
  { to: "/admin/products", icon: Package, label: "المنتجات" },
  { to: "/admin/inventory", icon: Boxes, label: "المخزون" },
  { to: "/admin/categories", icon: FolderOpen, label: "الفئات" },
  { to: "/admin/orders", icon: ShoppingCart, label: "الطلبات", badge: 5 },
  { to: "/admin/customers", icon: Users, label: "العملاء" },
  { to: "/admin/coupons", icon: Tag, label: "الكوبونات" },
  { to: "/admin/delivery", icon: Truck, label: "التوصيل والعملات" },
  { to: "/admin/returns", icon: RotateCcw, label: "المرتجعات", badge: 2 },
  { to: "/admin/notifications", icon: Megaphone, label: "الإشعارات" },
  { to: "/admin/reports", icon: BarChart3, label: "التقارير" },
  { to: "/admin/activity", icon: Activity, label: "سجل النشاطات" },
  { to: "/admin/settings", icon: Settings, label: "الإعدادات" },
];

const AdminLayout = ({ children }: { children: ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const initial = (user?.user_metadata?.full_name || user?.email || "م").charAt(0).toUpperCase();

  const SidebarContent = () => (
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
        {navItems.map(({ to, icon: Icon, label, end, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition-all",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="flex-1 text-right">{label}</span>}
            {!collapsed && badge && (
              <Badge variant="destructive" className="text-[9px] h-4 min-w-4 flex items-center justify-center px-1">
                {badge}
              </Badge>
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
          {collapsed ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>
      </div>

      {/* Back to store */}
      <div className="border-t border-border p-3">
        <NavLink to="/" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>العودة للمتجر</span>}
        </NavLink>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex" dir="rtl">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar - Mobile */}
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-64 bg-card border-l border-border shadow-xl transition-transform lg:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Sidebar - Desktop */}
      <aside
        className={cn(
          "hidden lg:flex flex-col bg-card border-l border-border shadow-sm transition-all",
          collapsed ? "w-14" : "w-52"
        )}
      >
        <SidebarContent />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-12 bg-card border-b border-border flex items-center justify-between px-3 gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="lg:hidden h-8 w-8" onClick={() => setMobileOpen(true)}>
              <Menu className="h-4 w-4" />
            </Button>
            <div className="relative hidden sm:block">
              <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input placeholder="بحث..." className="pr-8 w-56 h-8 text-xs" />
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Button variant="ghost" size="icon" className="relative h-8 w-8" onClick={() => navigate("/admin/notifications")} title="الإشعارات">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-1.5 w-1.5 bg-destructive rounded-full" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold hover:opacity-90 transition" aria-label="حساب المدير">
                  {initial}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="text-xs truncate">{user?.email || "المدير"}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-xs" onClick={() => navigate("/admin/settings")}>
                  <Settings className="h-3.5 w-3.5 ml-2" />الإعدادات
                </DropdownMenuItem>
                <DropdownMenuItem className="text-xs" onClick={() => navigate("/")}>
                  <LogOut className="h-3.5 w-3.5 ml-2" />العودة للمتجر
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-xs text-destructive focus:text-destructive" onClick={async () => { await signOut(); navigate("/auth"); }}>
                  <LogOut className="h-3.5 w-3.5 ml-2" />تسجيل الخروج
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-2.5 md:p-4 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
