import { useNavigate } from "react-router-dom";
import { Menu, Search, Bell, Settings, Home, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface AdminTopHeaderProps {
  onOpenMobile: () => void;
  pendingCount: number;
  userEmail?: string;
  userInitial: string;
  onSignOut: () => void;
}

export const AdminTopHeader = ({
  onOpenMobile,
  pendingCount,
  userEmail,
  userInitial,
  onSignOut,
}: AdminTopHeaderProps) => {
  const navigate = useNavigate();

  return (
    <header className="h-12 bg-card border-b border-border flex items-center justify-between px-3 gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden h-8 w-8"
          onClick={onOpenMobile}
          aria-label="فتح القائمة"
        >
          <Menu className="h-4 w-4" />
        </Button>
        <div className="relative hidden sm:block">
          <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input placeholder="بحث..." className="pr-8 w-56 h-8 text-xs" />
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8"
          onClick={() => navigate("/admin/notifications")}
          title="الإشعارات"
          aria-label="الإشعارات"
        >
          <Bell className={cn("h-4 w-4", pendingCount > 0 && "animate-pulse")} />
          {pendingCount > 0 && (
            <span className="absolute top-1 right-1 h-2 w-2 bg-destructive rounded-full" />
          )}
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold hover:opacity-90 transition"
              aria-label="حساب المدير"
            >
              {userInitial}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel className="text-xs truncate">
              {userEmail || "المدير"}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-xs" onClick={() => navigate("/admin/settings")}>
              <Settings className="h-3.5 w-3.5 ml-2" />
              الإعدادات
            </DropdownMenuItem>
            <DropdownMenuItem className="text-xs" onClick={() => navigate("/")}>
              <Home className="h-3.5 w-3.5 ml-2" />
              العودة للمتجر
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-xs text-destructive focus:text-destructive"
              onClick={onSignOut}
            >
              <LogOut className="h-3.5 w-3.5 ml-2" />
              تسجيل الخروج
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default AdminTopHeader;
