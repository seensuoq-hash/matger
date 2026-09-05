import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShieldAlert, Search, ArrowUpRight } from "lucide-react";

interface AuditLogViewerTabProps {
  filteredAuditLogs: any[];
  sensitiveLogsCount: number;
  auditSearch: string;
  onAuditSearchChange: (v: string) => void;
  auditCategory: string;
  onAuditCategoryChange: (v: string) => void;
  auditCategories: string[];
  onNavigateFullLog: () => void;
}

export const AuditLogViewerTab: React.FC<AuditLogViewerTabProps> = ({
  filteredAuditLogs,
  sensitiveLogsCount,
  auditSearch,
  onAuditSearchChange,
  auditCategory,
  onAuditCategoryChange,
  auditCategories,
  onNavigateFullLog,
}) => {
  return (
    <Card className="rounded-2xl border-border/80 shadow-sm">
      <CardHeader className="pb-3 border-b border-border/60">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              سجل الرقابة والعمليات الحساسة (Super Admin Audit)
            </CardTitle>
            <CardDescription className="text-xs">
              توثيق التغييرات الحرجة في الصلاحيات، المرتجعات، وتعديلات الأسعار
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs font-mono w-fit">
              {filteredAuditLogs.length} من {sensitiveLogsCount} عملية
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={onNavigateFullLog}
              className="rounded-xl text-xs gap-1.5 h-7"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              السجل الكامل
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-3">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="بحث في العمليات والتفاصيل..."
              value={auditSearch}
              onChange={(e) => onAuditSearchChange(e.target.value)}
              className="h-9 pr-9 text-xs rounded-xl"
            />
          </div>
          <Select value={auditCategory} onValueChange={onAuditCategoryChange}>
            <SelectTrigger className="h-9 text-xs rounded-xl sm:w-48">
              <SelectValue placeholder="كل الفئات" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-xs">كل الفئات</SelectItem>
              {auditCategories.map((cat) => (
                <SelectItem key={cat} value={cat} className="text-xs">
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-muted/40 border-b border-border text-muted-foreground text-right">
              <tr>
                <th className="p-3.5 font-bold">العملية</th>
                <th className="p-3.5 font-bold">الفئة</th>
                <th className="p-3.5 font-bold">المنفذ</th>
                <th className="p-3.5 font-bold">التفاصيل</th>
                <th className="p-3.5 font-bold">الوقت والتاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredAuditLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground">
                    لا توجد عمليات حساسة مطابقة لمعايير التصفية
                  </td>
                </tr>
              ) : (
                filteredAuditLogs.slice(0, 30).map((log: any) => (
                  <tr key={log.id} className="hover:bg-muted/20 transition-colors">
                    <td className="p-3.5 font-bold text-foreground flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      {log.action}
                    </td>
                    <td className="p-3.5">
                      <Badge variant="outline" className="text-[10px] bg-muted">
                        {log.category}
                      </Badge>
                    </td>
                    <td className="p-3.5 text-muted-foreground font-mono text-[10px]">
                      {log.actor_email || "—"}
                    </td>
                    <td className="p-3.5 text-muted-foreground max-w-md truncate" title={log.details}>
                      {log.details || "—"}
                    </td>
                    <td className="p-3.5 text-muted-foreground font-mono text-[11px]">
                      {new Date(log.created_at).toLocaleString("ar-YE")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {filteredAuditLogs.length > 30 && (
          <div className="p-3 text-center border-t border-border/60">
            <p className="text-[10px] text-muted-foreground">
              يعرض 30 من أصل {filteredAuditLogs.length} عملية. استخدم الفلاتر لتضييق النتائج.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AuditLogViewerTab;
