import { Card, CardContent } from "@/components/ui/card";
import { TicketPercent, Users, Calendar } from "lucide-react";

interface CouponStatsCardsProps {
  activeCount: number;
  totalUsage: number;
  expiredCount: number;
}

export const CouponStatsCards = ({
  activeCount,
  totalUsage,
  expiredCount,
}: CouponStatsCardsProps) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Card>
        <CardContent className="p-2 text-center">
          <TicketPercent className="h-4 w-4 text-primary mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{activeCount}</p>
          <p className="text-[9px] text-muted-foreground">نشطة</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2 text-center">
          <Users className="h-4 w-4 text-primary mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{totalUsage}</p>
          <p className="text-[9px] text-muted-foreground">استخدام</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2 text-center">
          <Calendar className="h-4 w-4 text-warning mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{expiredCount}</p>
          <p className="text-[9px] text-muted-foreground">منتهية</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default CouponStatsCards;
