import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Crown, ShieldCheck } from "lucide-react";
import type { StaffMember } from "../StaffTable";

export const StaffAvatar = ({ name }: { name: string }) => (
  <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 font-black flex items-center justify-center text-xs">
    {(name || "م").charAt(0)}
  </div>
);

export const CurrentUserBadge = () => (
  <Badge variant="outline" className="text-[9px] bg-primary/10 text-primary border-primary/20">
    حسابك
  </Badge>
);

export const RoleBadge = ({ role, short = false }: { role: string; short?: boolean }) =>
  role === "admin" ? (
    <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800 text-[10px] gap-1 font-bold">
      <Crown className="w-3 h-3" />
      {short ? "مدير نظام" : "مدير نظام (Admin)"}
    </Badge>
  ) : (
    <Badge className="bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-800 text-[10px] gap-1 font-bold">
      <ShieldCheck className="w-3 h-3" />
      {short ? "مشرف" : "مشرف (Moderator)"}
    </Badge>
  );

export const RoleSelect = ({
  staff,
  disabled,
  widthClass = "w-28",
  onChangeRole,
}: {
  staff: StaffMember;
  disabled?: boolean;
  widthClass?: string;
  onChangeRole: (targetUserId: string, newRole: "admin" | "moderator") => void;
}) => (
  <Select
    value={staff.role}
    onValueChange={(val: "admin" | "moderator") => onChangeRole(staff.id, val)}
    disabled={disabled}
  >
    <SelectTrigger className={`h-7 text-[11px] rounded-lg ${widthClass}${disabled ? " opacity-50" : ""}`}>
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="admin" className="text-xs">👑 مدير</SelectItem>
      <SelectItem value="moderator" className="text-xs">🛡️ مشرف</SelectItem>
    </SelectContent>
  </Select>
);

export const RevokeButton = ({
  staff,
  disabled,
  onRevokeRole,
}: {
  staff: StaffMember;
  disabled?: boolean;
  onRevokeRole: (targetUserId: string, targetName: string) => void;
}) => (
  <Button
    variant="ghost"
    size="sm"
    disabled={disabled}
    onClick={() => onRevokeRole(staff.id, staff.full_name)}
    className={`h-7 px-2 text-[11px] text-rose-600 rounded-lg${disabled ? " opacity-50" : " hover:text-rose-700 hover:bg-rose-500/10"}`}
  >
    سحب الصلاحية
  </Button>
);
