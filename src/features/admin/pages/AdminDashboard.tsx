import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ShoppingCart, Package, Users, DollarSign,
  ArrowUpRight, ArrowDownRight
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from "recharts";
import { initialOrders } from "../components/orders/OrderTypes";

const salesData = [
  { day: "السبت", sales: 4200 }, { day: "الأحد", sales: 3800 },
  { day: "الإثنين", sales: 5100 }, { day: "الثلاثاء", sales: 4600 },
  { day: "الأربعاء", sales: 5800 }, { day: "الخميس", sales: 7200 },
  { day: "الجمعة", sales: 6100 },
];

const categoryData = [
  { name: "فرامل", value: 35, color: "hsl(var(--primary))" },
  { name: "فلاتر", value: 25, color: "hsl(var(--accent))" },
  { name: "إنارة", value: 20, color: "hsl(var(--warning))" },
  { name: "محركات", value: 15, color: "hsl(var(--destructive))" },
  { name: "أخرى", value: 5, color: "hsl(var(--muted-foreground))" },
];

const monthlyData = [
  { month: "يناير", revenue: 32000 }, { month: "فبراير", revenue: 35000 },
  { month: "مارس", revenue: 41000 }, { month: "أبريل", revenue: 38000 },
  { month: "مايو", revenue: 45000 }, { month: "يونيو", revenue: 52000 },
];

const statusColors: Record<string, string> = {
  "جديد": "bg-accent text-accent-foreground",
  "قيد المعالجة": "bg-warning/10 text-warning",
  "قيد الشحن": "bg-primary/10 text-primary",
  "مكتمل": "bg-primary/10 text-primary",
  "ملغي": "bg-destructive/10 text-destructive",
};

const AdminDashboard = () => {
  const navigate = useNavigate();

  // Dynamic KPIs from orders data
  const kpis = useMemo(() => {
    const totalSales = initialOrders.filter(o => o.status !== "ملغي").reduce((sum, o) => sum + o.total, 0);
    const totalOrders = initialOrders.length;
    const activeProducts = 342;
    const customers = new Set(initialOrders.map(o => o.customer)).size;

    return [
      { label: "إجمالي المبيعات", value: `${totalSales.toLocaleString()} ر.س`, change: "+12.5%", up: true, icon: DollarSign },
      { label: "الطلبات", value: `${totalOrders}`, change: "+8.3%", up: true, icon: ShoppingCart },
      { label: "العملاء", value: `${customers}`, change: "+5.2%", up: true, icon: Users },
      { label: "المنتجات", value: `${activeProducts}`, change: "-2.1%", up: false, icon: Package },
    ];
  }, []);

  const topProducts = useMemo(() => {
    const productMap = new Map<string, { sold: number; revenue: number }>();
    initialOrders.filter(o => o.status !== "ملغي").forEach(o => {
      o.items.forEach(item => {
        const existing = productMap.get(item.name) || { sold: 0, revenue: 0 };
        productMap.set(item.name, { sold: existing.sold + item.qty, revenue: existing.revenue + item.qty * item.price });
      });
    });
    return Array.from(productMap.entries())
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 4);
  }, []);

  return (
    <AdminLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-lg font-bold text-foreground">لوحة التحكم</h1>
          <p className="text-[11px] text-muted-foreground">نظرة عامة على أداء المتجر</p>
        </div>

        {/* KPIs - Compact */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {kpis.map((kpi) => (
            <Card key={kpi.label} className="overflow-hidden">
              <CardContent className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <kpi.icon className="h-4 w-4" />
                  </div>
                  <span className={`flex items-center gap-0.5 text-[10px] font-medium ${kpi.up ? "text-primary" : "text-destructive"}`}>
                    {kpi.up ? <ArrowUpRight className="h-2.5 w-2.5" /> : <ArrowDownRight className="h-2.5 w-2.5" />}
                    {kpi.change}
                  </span>
                </div>
                <p className="text-base font-bold text-foreground">{kpi.value}</p>
                <p className="text-[10px] text-muted-foreground">{kpi.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <Card className="lg:col-span-2">
            <CardHeader className="pb-1 px-4 pt-3">
              <CardTitle className="text-xs font-semibold">المبيعات الأسبوعية</CardTitle>
            </CardHeader>
            <CardContent className="px-2 pb-3">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(v: number) => `${v.toLocaleString()} ر.س`} contentStyle={{ fontSize: 11 }} />
                  <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1 px-4 pt-3">
              <CardTitle className="text-xs font-semibold">حسب الفئة</CardTitle>
            </CardHeader>
            <CardContent className="px-2 pb-3">
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value">
                    {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ fontSize: 11 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-1.5 mt-1 justify-center">
                {categoryData.map((c) => (
                  <span key={c.name} className="flex items-center gap-0.5 text-[9px] text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Revenue + Top Products */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <Card>
            <CardHeader className="pb-1 px-4 pt-3">
              <CardTitle className="text-xs font-semibold">الإيرادات الشهرية</CardTitle>
            </CardHeader>
            <CardContent className="px-2 pb-3">
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(v: number) => `${v.toLocaleString()} ر.س`} contentStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-1 px-4 pt-3">
              <CardTitle className="text-xs font-semibold">الأكثر مبيعاً</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 px-4 pb-3">
              {topProducts.map((p, i) => (
                <div key={p.name} className="flex items-center gap-2.5">
                  <span className="h-6 w-6 rounded-md bg-primary/10 text-primary flex items-center justify-center text-[11px] font-bold">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{p.name}</p>
                    <p className="text-[10px] text-muted-foreground">{p.sold} وحدة</p>
                  </div>
                  <span className="text-xs font-semibold text-foreground">{p.revenue.toLocaleString()} ر.س</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader className="pb-1 px-4 pt-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xs font-semibold">آخر الطلبات</CardTitle>
              <Button variant="outline" size="sm" className="text-[10px] h-6 px-2" onClick={() => navigate("/admin/orders")}>عرض الكل</Button>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-3">
            <div className="space-y-1.5">
              {initialOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => navigate("/admin/orders")}>
                  <div className="h-7 w-7 rounded-md bg-primary/10 flex items-center justify-center">
                    <ShoppingCart className="h-3 w-3 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-medium text-foreground">{order.id}</span>
                      <span className={`text-[9px] px-1 py-0.5 rounded-full font-medium ${statusColors[order.status]}`}>{order.status}</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground">{order.customer}</p>
                  </div>
                  <span className="text-xs font-semibold text-foreground">{order.total.toLocaleString()} ر.س</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
