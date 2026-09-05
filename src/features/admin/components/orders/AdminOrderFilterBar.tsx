import { Button } from "@/components/ui/button";
import { statuses } from "./OrderTypes";

interface AdminOrderFilterBarProps {
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  totalOrders: number;
  statusCounts: Record<string, number>;
}

export const AdminOrderFilterBar = ({
  statusFilter,
  setStatusFilter,
  totalOrders,
  statusCounts,
}: AdminOrderFilterBarProps) => {
  return (
    <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
      <Button
        variant={statusFilter === "الكل" ? "default" : "outline"}
        size="sm"
        className="text-[10px] shrink-0 h-7 px-2.5"
        onClick={() => setStatusFilter("الكل")}
      >
        الكل ({totalOrders})
      </Button>
      {statuses.map((s) => (
        <Button
          key={s}
          variant={statusFilter === s ? "default" : "outline"}
          size="sm"
          className="text-[10px] shrink-0 h-7 px-2.5"
          onClick={() => setStatusFilter(s)}
        >
          {s} ({statusCounts[s] || 0})
        </Button>
      ))}
    </div>
  );
};

export default AdminOrderFilterBar;
