import React from "react";
import { StaffRow, StaffCard } from "./staff-table/StaffRow";

export interface StaffMember {
  id: string;
  full_name: string;
  phone?: string;
  role: string;
  created_at: string;
}

interface StaffTableProps {
  staffList: StaffMember[];
  currentUserId?: string;
  onChangeRole: (targetUserId: string, newRole: "admin" | "moderator") => void;
  onRevokeRole: (targetUserId: string, targetName: string) => void;
}

export const StaffTable: React.FC<StaffTableProps> = ({
  staffList,
  currentUserId,
  onChangeRole,
  onRevokeRole,
}) => {
  const rowProps = { currentUserId, onChangeRole, onRevokeRole };

  return (
    <>
    <div className="overflow-x-auto hidden sm:block">
      <table className="w-full text-xs">
        <thead className="bg-muted/40 border-b border-border text-muted-foreground text-right">
          <tr>
            <th className="p-3.5 font-bold">المشرف</th>
            <th className="p-3.5 font-bold">الهاتف</th>
            <th className="p-3.5 font-bold">الرتبة الحالية</th>
            <th className="p-3.5 font-bold">تاريخ الانضمام</th>
            <th className="p-3.5 font-bold text-left">الإجراءات</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {staffList.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-8 text-center text-muted-foreground">
                لا يوجد مشرفون يطابقون معايير البحث
              </td>
            </tr>
          ) : (
            staffList.map((staff: any) => (
              <StaffRow key={staff.id} staff={staff} {...rowProps} />
            ))
          )}
        </tbody>
      </table>
    </div>

      {/* Mobile card list */}
      <div className="sm:hidden divide-y divide-border/60">
        {staffList.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground text-xs">
            لا يوجد مشرفون يطابقون معايير البحث
          </div>
        ) : (
          staffList.map((staff: any) => (
            <StaffCard key={staff.id} staff={staff} {...rowProps} />
          ))
        )}
      </div>
  </>
  );
};
