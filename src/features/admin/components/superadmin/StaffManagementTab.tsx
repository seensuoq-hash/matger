import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { KeyRound, Search } from "lucide-react";
import { AddAdminDialog } from "./AddAdminDialog";
import { StaffTable, StaffMember } from "./StaffTable";

export type { StaffMember };

interface StaffManagementTabProps {
  filteredStaff: StaffMember[];
  searchStaff: string;
  onSearchStaffChange: (v: string) => void;
  candidates: any[];
  newAdminUserId: string;
  onNewAdminUserIdChange: (v: string) => void;
  newAdminRole: "admin" | "moderator";
  onNewAdminRoleChange: (v: "admin" | "moderator") => void;
  addAdminDialogOpen: boolean;
  onAddAdminDialogOpenChange: (v: boolean) => void;
  onAssignRole: () => void;
  onRevokeRole: (targetUserId: string, targetName: string) => void;
  onChangeRole: (targetUserId: string, newRole: "admin" | "moderator") => void;
  currentUserId?: string;
}

export const StaffManagementTab: React.FC<StaffManagementTabProps> = ({
  filteredStaff,
  searchStaff,
  onSearchStaffChange,
  candidates,
  newAdminUserId,
  onNewAdminUserIdChange,
  newAdminRole,
  onNewAdminRoleChange,
  addAdminDialogOpen,
  onAddAdminDialogOpenChange,
  onAssignRole,
  onRevokeRole,
  onChangeRole,
  currentUserId,
}) => {
  return (
    <Card className="rounded-2xl border-border/80 shadow-sm">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60">
        <div>
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-amber-500" />
            المشرفون ومدراء النظام الحاليون
          </CardTitle>
          <CardDescription className="text-xs">
            إدارة حسابات المسؤولين وتحديد رتب الوصول إلى لوحة الإدارة ومراقبة نشاطاتهم
          </CardDescription>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <Search className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="بحث عن مشرف..."
              value={searchStaff}
              onChange={(e) => onSearchStaffChange(e.target.value)}
              className="h-9 pr-9 text-xs rounded-xl w-full sm:w-48"
            />
          </div>

          <AddAdminDialog
            open={addAdminDialogOpen}
            onOpenChange={onAddAdminDialogOpenChange}
            candidates={candidates}
            newAdminUserId={newAdminUserId}
            onNewAdminUserIdChange={onNewAdminUserIdChange}
            newAdminRole={newAdminRole}
            onNewAdminRoleChange={onNewAdminRoleChange}
            onAssignRole={onAssignRole}
          />
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <StaffTable
          staffList={filteredStaff}
          currentUserId={currentUserId}
          onChangeRole={onChangeRole}
          onRevokeRole={onRevokeRole}
        />
      </CardContent>
    </Card>
  );
};

export default StaffManagementTab;
