import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TrendingUp, MapPin, Users, Package } from "lucide-react";

import RevenueTrendChart from "../components/reports/RevenueTrendChart";
import SalesByRegionChart from "../components/reports/SalesByRegionChart";
import CustomerTypeChart from "../components/reports/CustomerTypeChart";
import TopProductsCard from "../components/reports/TopProductsCard";
import { useAdminReportsData } from "../hooks/useAdminReportsData";

const AdminReports = () => {
  const {
    period,
    setPeriod,
    currentData,
    totalRevenue,
    totalOrders,
    regionSales,
    customerTypeRevenue,
    topProducts,
    handleExport,
  } = useAdminReportsData();

  return (
    <AdminLayout>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">التقارير والإحصائيات</h1>
            <p className="text-[11px] text-muted-foreground">تحليل المبيعات والأداء والمنتجات الأكثر طلباً</p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-28 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">أسبوعي</SelectItem>
                <SelectItem value="monthly">شهري</SelectItem>
                <SelectItem value="yearly">سنوي</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Quick Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          <Card>
            <CardContent className="p-3 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-muted-foreground">إجمالي الإيرادات</p>
                <p className="text-base font-bold text-foreground mt-0.5">
                  {totalRevenue.toLocaleString()} <span className="text-[10px] font-normal text-muted-foreground">ر.س</span>
                </p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <TrendingUp className="w-4 h-4" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-muted-foreground">عدد الطلبات</p>
                <p className="text-base font-bold text-foreground mt-0.5">{totalOrders}</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Package className="w-4 h-4" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-muted-foreground">متوسط قيمة الطلب</p>
                <p className="text-base font-bold text-foreground mt-0.5">
                  {totalOrders > 0 ? Math.round(totalRevenue / totalOrders).toLocaleString() : 0}{" "}
                  <span className="text-[10px] font-normal text-muted-foreground">ر.س</span>
                </p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Users className="w-4 h-4" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-muted-foreground">المدن النشطة</p>
                <p className="text-base font-bold text-foreground mt-0.5">{regionSales.length}</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-4 h-4" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1: Revenue Trend */}
        <RevenueTrendChart
          data={currentData}
          period={period}
          onExport={() => handleExport("sales")}
        />

        {/* Charts Row 2: Regions & Customer Types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SalesByRegionChart
            regionSales={regionSales}
            onExport={() => handleExport("regions")}
          />
          <CustomerTypeChart
            customerTypeRevenue={customerTypeRevenue}
            onExport={() => handleExport("customers")}
          />
        </div>

        {/* Row 3: Top Products Table */}
        <TopProductsCard
          topProducts={topProducts}
          onExport={() => handleExport("products")}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminReports;