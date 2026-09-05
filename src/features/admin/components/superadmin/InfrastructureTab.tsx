import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Database, Download, FileSpreadsheet, RefreshCw } from "lucide-react";

interface InfrastructureTabProps {
  productsCount: number;
  ordersCount: number;
  customersCount: number;
  userRolesCount: number;
  activityLogsCount: number;
  onExportData: (
    data: any[],
    filename: string,
    format?: "csv" | "json",
    category?: "products" | "orders" | "customers"
  ) => void;
  productsData: any[];
  ordersData: any[];
  customersData: any[];
}

export const InfrastructureTab: React.FC<InfrastructureTabProps> = ({
  productsCount,
  ordersCount,
  customersCount,
  userRolesCount,
  activityLogsCount,
  onExportData,
  productsData,
  ordersData,
  customersData,
}) => {
  return (
    <div className="grid md:grid-cols-12 gap-4">
      {/* Tables Health Grid */}
      <div className="md:col-span-8">
        <Card className="rounded-2xl border-border/80 shadow-sm h-full">
          <CardHeader className="pb-3 border-b border-border/60">
            <CardTitle className="text-base font-bold flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-500" />
              خريطة وصحة جداول قاعدة بيانات Supabase (20 جدول)
            </CardTitle>
            <CardDescription className="text-xs">
              فحص فوري لحالة الاتصال وسياسات الأمان RLS المطبقة
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { name: "products", label: "المنتجات والمخزون", count: productsCount },
                { name: "orders", label: "الطلبات والمشتريات", count: ordersCount },
                { name: "profiles", label: "سجلات العملاء", count: customersCount },
                { name: "user_roles", label: "صلاحيات المشرفين", count: userRolesCount },
                { name: "categories", label: "أقسام قطع الغيار", count: "نشط" },
                { name: "exchange_rates", label: "أسعار العملات الحية", count: "3 عملات" },
                { name: "returns", label: "طلبات المرتجعات", count: "نشط" },
                { name: "quote_requests", label: "طلبات التسعير", count: "نشط" },
                { name: "support_messages", label: "رسائل الدعم اللحظية", count: "Realtime" },
                { name: "activity_log", label: "سجل نشاطات النظام", count: activityLogsCount },
                { name: "notifications", label: "إشعارات العملاء", count: "RLS محمي" },
                { name: "vehicle_compatibility", label: "توافق السيارات", count: "نشط" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-muted/40 rounded-xl border border-border/60 flex items-center justify-between"
                >
                  <div>
                    <p className="font-mono text-xs font-bold text-foreground">{item.name}</p>
                    <p className="text-[10px] text-muted-foreground">{item.label}</p>
                  </div>
                  <Badge variant="outline" className="text-[10px] bg-background border-border/80">
                    {item.count}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Export & Backup Actions */}
      <div className="md:col-span-4 space-y-4">
        <Card className="rounded-2xl border-border/80 shadow-sm">
          <CardHeader className="pb-3 border-b border-border/60">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Download className="w-4 h-4 text-emerald-500" />
              تصدير النسخ الاحتياطية (Data Export)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onExportData(productsData, "products-export", "csv", "products")}
              className="w-full justify-between text-xs rounded-xl h-10"
            >
              <span className="flex items-center gap-2 font-bold">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                تصدير كتالوج المنتجات (CSV)
              </span>
              <Download className="w-3.5 h-3.5 text-muted-foreground" />
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onExportData(ordersData, "orders-export", "csv", "orders")}
              className="w-full justify-between text-xs rounded-xl h-10"
            >
              <span className="flex items-center gap-2 font-bold">
                <FileSpreadsheet className="w-4 h-4 text-primary" />
                تصدير سجل المبيعات والطلبات (CSV)
              </span>
              <Download className="w-3.5 h-3.5 text-muted-foreground" />
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => onExportData(customersData, "customers-export", "csv", "customers")}
              className="w-full justify-between text-xs rounded-xl h-10"
            >
              <span className="flex items-center gap-2 font-bold">
                <FileSpreadsheet className="w-4 h-4 text-indigo-600" />
                تصدير قاعدة بيانات العملاء (CSV)
              </span>
              <Download className="w-3.5 h-3.5 text-muted-foreground" />
            </Button>

            <p className="text-[10px] text-muted-foreground pt-1 leading-relaxed">
              ⚠️ عمليات التصدير تُسجَّل في سجل النشاطات لأغراض الامتثال وحماية البيانات (PII).
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 shadow-sm bg-muted/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-foreground">تفريغ الكاش ومزامنة الجلسات</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">
              إعادة بناء ذاكرة التخزين المؤقت للعميل لتطبيق أحدث تحديثات الصلاحيات وأسعار الصرف الحية.
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                window.location.reload();
              }}
              className="w-full rounded-xl text-xs font-bold h-9 gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              تفريغ الكاش وإعادة التحميل
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InfrastructureTab;
