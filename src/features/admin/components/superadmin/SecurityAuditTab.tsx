import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Lock, ShieldAlert, LogOut, Eye } from "lucide-react";

interface SecurityAuditTabProps {
  user: any;
  onSignOutGlobal: () => void;
}

export const SecurityAuditTab: React.FC<SecurityAuditTabProps> = ({
  user,
  onSignOutGlobal,
}) => {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card className="rounded-2xl border-border/80 shadow-sm">
        <CardHeader className="pb-3 border-b border-border/60">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            جلسة العمل الحالية
          </CardTitle>
          <CardDescription className="text-xs">
            تفاصيل جلسة تسجيل الدخول النشطة في متصفحك الآن
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 space-y-3">
          <div className="flex justify-between items-center text-xs p-2.5 bg-muted/30 rounded-lg">
            <span className="text-muted-foreground">البريد الإلكتروني:</span>
            <span className="font-mono font-bold text-foreground" dir="ltr">
              {user?.email || "—"}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs p-2.5 bg-muted/30 rounded-lg">
            <span className="text-muted-foreground">معرّف المستخدم:</span>
            <span className="font-mono text-[10px] text-foreground truncate max-w-[200px]" dir="ltr">
              {user?.id || "—"}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs p-2.5 bg-muted/30 rounded-lg">
            <span className="text-muted-foreground">انتهاء الجلسة:</span>
            <span className="font-mono text-foreground">
              {user?.expires_at
                ? new Date(user.expires_at * 1000).toLocaleString("ar-YE")
                : "—"}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs p-2.5 bg-muted/30 rounded-lg">
            <span className="text-muted-foreground">تأكيد البريد:</span>
            <Badge variant={user?.email_confirmed_at ? "default" : "destructive"} className="text-[10px]">
              {user?.email_confirmed_at ? "✓ موثّق" : "✗ غير موثّق"}
            </Badge>
          </div>
          <div className="flex justify-between items-center text-xs p-2.5 bg-muted/30 rounded-lg">
            <span className="text-muted-foreground">آخر تسجيل دخول:</span>
            <span className="font-mono text-foreground">
              {user?.last_sign_in_at
                ? new Date(user.last_sign_in_at).toLocaleString("ar-YE")
                : "—"}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border/80 shadow-sm">
        <CardHeader className="pb-3 border-b border-border/60">
          <CardTitle className="text-base font-bold flex items-center gap-2">
            <Lock className="w-4 h-4 text-rose-500" />
            إجراءات أمنية
          </CardTitle>
          <CardDescription className="text-xs">
            حماية قوية لحساب المدير العام ومراقبة النشاط
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 space-y-3">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                المصادقة الثنائية (2FA / MFA)
              </span>
            </div>
            <p className="text-[11px] text-amber-700 dark:text-amber-300/80 leading-relaxed">
              لتفعيل MFA لجميع المشرفين، أضف عمود{' '}
              <code className="bg-amber-500/20 px-1 rounded">mfa_enabled</code> في Supabase Dashboard
              وفعّل <code className="bg-amber-500/20 px-1 rounded">Auth → Multi-Factor</code>.
              صلاحيات المشرفين تعتمد على دور قاعدة البيانات (<code className="bg-amber-500/20 px-1 rounded">user_roles</code>) فقط.
            </p>
          </div>

          <Button
            variant="destructive"
            size="sm"
            onClick={onSignOutGlobal}
            className="w-full rounded-xl text-xs font-bold h-10 gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            إنهاء جميع الجلسات وتسجيل الخروج
          </Button>

          <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <Eye className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                ملاحظة أمنية
              </span>
            </div>
            <p className="text-[11px] text-indigo-700 dark:text-indigo-300/80 leading-relaxed">
              عمليات تسجيل الخروج وتغيير الصلاحيات تُسجَّل تلقائياً في{' '}
              <code className="bg-indigo-500/20 px-1 rounded">activity_log</code>{' '}
              للمراجعة.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SecurityAuditTab;
