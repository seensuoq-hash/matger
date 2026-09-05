import { Card, CardContent } from "@/components/ui/card";
import { Users, UserCheck, UserX } from "lucide-react";

interface CustomerStatsCardsProps {
  totalCount: number;
  activeCount: number;
  bannedCount: number;
}

export const CustomerStatsCards = ({
  totalCount,
  activeCount,
  bannedCount,
}: CustomerStatsCardsProps) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Card>
        <CardContent className="p-2 text-center">
          <Users className="h-4 w-4 text-primary mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{totalCount}</p>
          <p className="text-[9px] text-muted-foreground">الإجمالي</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2 text-center">
          <UserCheck className="h-4 w-4 text-primary mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{activeCount}</p>
          <p className="text-[9px] text-muted-foreground">نشط</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2 text-center">
          <UserX className="h-4 w-4 text-destructive mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{bannedCount}</p>
          <p className="text-[9px] text-muted-foreground">محظور</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerStatsCards;
