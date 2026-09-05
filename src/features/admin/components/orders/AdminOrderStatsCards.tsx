import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, Clock, Truck, CreditCard } from "lucide-react";

interface AdminOrderStatsCardsProps {
  totalOrders: number;
  pendingCount: number;
  shippingCount: number;
  pendingPaymentCount: number;
}

export const AdminOrderStatsCards = ({
  totalOrders,
  pendingCount,
  shippingCount,
  pendingPaymentCount,
}: AdminOrderStatsCardsProps) => {
  return (
    <div className="grid grid-cols-4 gap-2">
      <Card>
        <CardContent className="p-2.5 text-center">
          <ShoppingCart className="h-4 w-4 text-primary mx-auto mb-0.5" />
          <p className="text-sm font-bold text-foreground">{totalOrders}</p>
          <p className="text-[9px] text-muted-foreground">الطلبات</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2.5 text-center">
          <Clock className="h-4 w-4 text-warning mx-auto mb-0.5" />
          <p className="text-sm font-bold text-foreground">{pendingCount}</p>
          <p className="text-[9px] text-muted-foreground">معلقة</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2.5 text-center">
          <Truck className="h-4 w-4 text-primary mx-auto mb-0.5" />
          <p className="text-sm font-bold text-foreground">{shippingCount}</p>
          <p className="text-[9px] text-muted-foreground">شحن</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2.5 text-center">
          <CreditCard className="h-4 w-4 text-warning mx-auto mb-0.5" />
          <p className="text-sm font-bold text-foreground">{pendingPaymentCount}</p>
          <p className="text-[9px] text-muted-foreground">دفع معلق</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminOrderStatsCards;
