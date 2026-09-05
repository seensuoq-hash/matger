import { Card, CardContent } from "@/components/ui/card";
import { Clock, CheckCircle2, XCircle } from "lucide-react";

interface AdminQuotesStatsProps {
  pendingCount: number;
  pricedCount: number;
  rejectedCount: number;
}

export const AdminQuotesStats = ({
  pendingCount,
  pricedCount,
  rejectedCount,
}: AdminQuotesStatsProps) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Card>
        <CardContent className="p-3 text-center">
          <Clock className="h-4 w-4 text-warning mx-auto mb-1" />
          <p className="text-lg font-bold text-foreground">{pendingCount}</p>
          <p className="text-[10px] text-muted-foreground">بانتظار التسعير</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-3 text-center">
          <CheckCircle2 className="h-4 w-4 text-primary mx-auto mb-1" />
          <p className="text-lg font-bold text-foreground">{pricedCount}</p>
          <p className="text-[10px] text-muted-foreground">تم تسعيرها</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-3 text-center">
          <XCircle className="h-4 w-4 text-destructive mx-auto mb-1" />
          <p className="text-lg font-bold text-foreground">{rejectedCount}</p>
          <p className="text-[10px] text-muted-foreground">مرفوضة / غير متوفرة</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminQuotesStats;
