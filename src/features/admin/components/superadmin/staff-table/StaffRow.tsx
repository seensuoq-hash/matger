import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { StaffMember } from "../StaffTable";
import {
  StaffAvatar,
  CurrentUserBadge,
  RoleBadge,
  RoleSelect,
  RevokeButton,
} from "./StaffBits";

interface RowProps {
  staff: StaffMember;
  currentUserId?: string;
  onChangeRole: (targetUserId: string, newRole: "admin" | "moderator") => void;
  onRevokeRole: (targetUserId: string, targetName: string) => void;
}

export const StaffRow: React.FC<RowProps> = ({
  staff,
  currentUserId,
  onChangeRole,
  onRevokeRole,
}) => {
  const isCurrentUser = staff.id === currentUserId;
  return (
    <tr className="hover:bg-muted/20 transition-colors">
      <td className="p-3.5">
        <div className="flex items-center gap-2.5">
          <StaffAvatar name={staff.full_name} />
          <div>
            <div className="font-bold text-foreground flex items-center gap-1.5">
              {staff.full_name}
              {isCurrentUser && <CurrentUserBadge />}
            </div>
            <p className="text-[10px] text-muted-foreground font-mono truncate max-w-xs">{staff.id}</p>
          </div>
        </div>
      </td>

      <td className="p-3.5 font-mono text-muted-foreground">
        {staff.phone || "—"}
      </td>

      <td className="p-3.5">
        <RoleBadge role={staff.role} />
      </td>

      <td className="p-3.5 text-muted-foreground">
        {new Date(staff.created_at).toLocaleDateString("ar-YE")}
      </td>

      <td className="p-3.5 text-left">
        <div className="flex items-center justify-end gap-1.5">
          {isCurrentUser ? (
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex items-center gap-1.5 cursor-not-allowed">
                    <RoleSelect staff={staff} disabled onChangeRole={onChangeRole} />
                    <RevokeButton staff={staff} disabled onRevokeRole={onRevokeRole} />
                  </span>
                </TooltipTrigger>
                <TooltipContent side="top" className="text-xs">
                  لا يمكنك تعديل صلاحيات حسابك الحالي لمنع قفل النظام
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ) : (
            <>
              <RoleSelect staff={staff} onChangeRole={onChangeRole} />
              <RevokeButton staff={staff} onRevokeRole={onRevokeRole} />
            </>
          )}
        </div>
      </td>
    </tr>
  );
};

export const StaffCard: React.FC<RowProps> = ({
  staff,
  currentUserId,
  onChangeRole,
  onRevokeRole,
}) => {
  const isCurrentUser = staff.id === currentUserId;
  return (
    <div className="p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <StaffAvatar name={staff.full_name} />
          <div className="min-w-0">
            <div className="font-bold text-foreground text-xs flex items-center gap-1.5 flex-wrap">
              {staff.full_name}
              {isCurrentUser && <CurrentUserBadge />}
            </div>
            <p className="text-[10px] text-muted-foreground font-mono" dir="ltr">
              {staff.phone || "—"}
            </p>
          </div>
        </div>
        <RoleBadge role={staff.role} short />
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] text-muted-foreground">
          انضم {new Date(staff.created_at).toLocaleDateString("ar-YE")}
        </span>
        <div className="flex items-center gap-1.5">
          <RoleSelect
            staff={staff}
            disabled={isCurrentUser}
            widthClass="w-24"
            onChangeRole={onChangeRole}
          />
          <RevokeButton
            staff={staff}
            disabled={isCurrentUser}
            onRevokeRole={onRevokeRole}
          />
        </div>
      </div>
    </div>
  );
};
