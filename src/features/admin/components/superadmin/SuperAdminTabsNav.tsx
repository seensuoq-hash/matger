import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Sliders, Cpu, DollarSign, Shield, Activity } from "lucide-react";

export const SuperAdminTabsNav = () => (
  <TabsList className="bg-muted/60 p-1 rounded-2xl border border-border/70 grid grid-cols-2 sm:flex sm:flex-wrap h-auto gap-1">
    <TabsTrigger value="staff" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
      <Users className="w-4 h-4" />
      فريق العمل والصلاحيات
    </TabsTrigger>
    <TabsTrigger value="flags" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
      <Sliders className="w-4 h-4" />
      مفاتيح ميزات المنصة
    </TabsTrigger>
    <TabsTrigger value="infrastructure" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
      <Cpu className="w-4 h-4" />
      البنية التحتية والنسخ الاحتياطي
    </TabsTrigger>
    <TabsTrigger value="finance" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
      <DollarSign className="w-4 h-4" />
      المحرك المالي والصرف
    </TabsTrigger>
    <TabsTrigger value="security" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
      <Shield className="w-4 h-4" />
      الأمان والحسابات
    </TabsTrigger>
    <TabsTrigger value="audit" className="rounded-xl text-xs font-bold gap-1.5 py-2 px-2 justify-center">
      <Activity className="w-4 h-4" />
      سجل العمليات الحساسة
    </TabsTrigger>
  </TabsList>
);
