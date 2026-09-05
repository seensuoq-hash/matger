import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

const statusColors: Record<string, string> = {
  "جديد": "bg-accent text-accent-foreground",
  "قيد المعالجة": "bg-warning/10 text-warning",
  "قيد الشحن": "bg-primary/10 text-primary",
  "مكتمل": "bg-primary/10 text-primary",
  "ملغي": "bg-destructive/10 text-destructive",
};

interface AdminRecentOrdersCardProps {
  orders: any[];
}

export const AdminRecentOrdersCard: React.FC<AdminRecentOrdersCardProps> = ({ orders }) => {
  const navigate = useNavigate();

  return (
    <Card>
      <CardHeader className="pb-1 px-4 pt-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xs font-semibold">آخر الطلبات</CardTitle>
          <Button
            variant="outline"
            size="sm"
            className="text-[10px] h-6 px-2"
            onClick={() => navigate("/admin/orders")}
          >
            عرض الكل
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-3">
        <div className="space-y-1.5">
          {orders.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">لا توجد طلبات بعد</p>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => navigate("/admin/orders")}
              >
                <div className="h-7 w-7 rounded-md bg-primary/10 flex items-center justify-center">
                  <ShoppingCart className="h-3 w-3 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium text-foreground">
                      {order.order_number}
                    </span>
                    <span
                      className={`text-[9px] px-1 py-0.5 rounded-full font-medium ${
                        statusColors[order.status] || ""
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">{order.customer_name}</p>
                </div>
                <span className="text-xs font-semibold text-foreground">
                  {Number(order.total).toLocaleString()} ر.س
                </span>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminRecentOrdersCard;
