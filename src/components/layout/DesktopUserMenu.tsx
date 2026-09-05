import { Link, useNavigate } from "react-router-dom";
import { User, ChevronDown, Crown, LayoutDashboard, LogOut } from "lucide-react";
import { useAuth, isSuperAdminEmail } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const DesktopUserMenu = () => {
  const navigate = useNavigate();
  const { user, isAdmin, isSuperAdmin, signOut } = useAuth();

  if (!user) {
    return (
      <Link
        to="/auth"
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border hover:bg-muted text-xs font-semibold text-foreground transition-colors"
      >
        <User className="w-4 h-4 text-muted-foreground" />
        <span>دخول / تسجيل</span>
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted transition-colors outline-none cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground border border-border flex items-center justify-center text-xs font-bold">
          {(user.user_metadata?.full_name || user.email || "م").charAt(0).toUpperCase()}
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="text-xs">
          <p className="font-bold text-foreground truncate">
            {user.user_metadata?.full_name || "مرحباً بك"}
          </p>
          <p className="text-[11px] text-muted-foreground truncate">{user.email}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {(isAdmin || isSuperAdmin || isSuperAdminEmail(user.email)) && (
          <>
            {(isSuperAdmin || isSuperAdminEmail(user.email)) && (
              <DropdownMenuItem
                onClick={() => navigate("/admin/super-admin")}
                className="text-xs cursor-pointer font-bold text-amber-500 hover:text-amber-600"
              >
                <Crown className="w-3.5 h-3.5 ml-2 text-amber-500" />
                لوحة المدير العام (Super Admin)
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onClick={() => navigate("/admin")}
              className="text-xs cursor-pointer font-bold text-primary"
            >
              <LayoutDashboard className="w-3.5 h-3.5 ml-2" />
              لوحة تحكم الإدارة
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem onClick={() => navigate("/profile")} className="text-xs cursor-pointer">
          <User className="w-3.5 h-3.5 ml-2" />
          الملف الشخصي
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/orders")} className="text-xs cursor-pointer">
          طلباتي
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/addresses")} className="text-xs cursor-pointer">
          عناوين الشحن
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/settings")} className="text-xs cursor-pointer">
          الإعدادات
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={async () => {
            await signOut();
            navigate("/");
          }}
          className="text-xs text-destructive focus:text-destructive cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5 ml-2" />
          تسجيل الخروج
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DesktopUserMenu;
