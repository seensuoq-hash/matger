import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Crown, ShieldCheck } from "lucide-react";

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
  return (
    <div className="overflow-x-auto">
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
            staffList.map((staff: any) => {
              const isCurrentUser = staff.id === currentUserId;
              return (
                <tr key={staff.id} className="hover:bg-muted/20 transition-colors">
                  <td className="p-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 font-black flex items-center justify-center text-xs">
                        {(staff.full_name || "م").charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-foreground flex items-center gap-1.5">
                          {staff.full_name}
                          {isCurrentUser && (
                            <Badge variant="outline" className="text-[9px] bg-primary/10 text-primary border-primary/20">
                              حسابك
                            </Badge>
                          )}
                        </div>
                        <p className="text-[10px] text-muted-foreground font-mono truncate max-w-xs">{staff.id}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-3.5 font-mono text-muted-foreground">
                    {staff.phone || "—"}
                  </td>

                  <td className="p-3.5">
                    {staff.role === "admin" ? (
                      <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800 text-[10px] gap-1 font-bold">
                        <Crown className="w-3 h-3" />
                        مدير نظام (Admin)
                      </Badge>
                    ) : (
                      <Badge className="bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-800 text-[10px] gap-1 font-bold">
                        <ShieldCheck className="w-3 h-3" />
                        مشرف (Moderator)
                      </Badge>
                    )}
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
                                <Select
                                  value={staff.role}
                                  onValueChange={(val: "admin" | "moderator") => onChangeRole(staff.id, val)}
                                  disabled={true}
                                >
                                  <SelectTrigger className="h-7 text-[11px] rounded-lg w-28 opacity-50">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="admin" className="text-xs">👑 مدير</SelectItem>
                                    <SelectItem value="moderator" className="text-xs">🛡️ مشرف</SelectItem>
                                  </SelectContent>
                                </Select>

                                <Button
                                  variant="ghost"
                                  size="sm"
                                  disabled={true}
                                  className="h-7 px-2 text-[11px] text-rose-600 opacity-50 rounded-lg"
                                >
                                  سحب الصلاحية
                                </Button>
                              </span>
                            </TooltipTrigger>
                            <TooltipContent side="top" className="text-xs">
                              لا يمكنك تعديل صلاحيات حسابك الحالي لمنع قفل النظام
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      ) : (
                        <>
                          <Select
                            value={staff.role}
                            onValueChange={(val: "admin" | "moderator") => onChangeRole(staff.id, val)}
                          >
                            <SelectTrigger className="h-7 text-[11px] rounded-lg w-28">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admin" className="text-xs">👑 مدير</SelectItem>
                              <SelectItem value="moderator" className="text-xs">🛡️ مشرف</SelectItem>
                            </SelectContent>
                          </Select>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onRevokeRole(staff.id, staff.full_name)}
                            className="h-7 px-2 text-[11px] text-rose-600 hover:text-rose-700 hover:bg-rose-500/10 rounded-lg"
                          >
                            سحب الصلاحية
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};
