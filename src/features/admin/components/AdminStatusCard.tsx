import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  variant?: "default" | "success" | "warning" | "danger";
  borderHighlight?: boolean;
  onClick?: () => void;
}

const variantClasses: Record<string, string> = {
  default: "text-primary bg-primary/10",
  success: "text-primary bg-primary/10",
  warning: "text-warning bg-warning/10",
  danger: "text-destructive bg-destructive/10",
};

const AdminStatusCard = ({ icon, value, label, variant = "default", borderHighlight, onClick }: StatusBadgeProps) => (
  <Card
    onClick={onClick}
    className={cn(
      "transition-all hover:shadow-sm",
      onClick && "cursor-pointer hover:border-primary/40",
      borderHighlight && variant === "warning" && "border-warning/40",
      borderHighlight && variant === "danger" && "border-destructive/50"
    )}
  >
    <CardContent className="p-2 flex items-center gap-2">
      <div className={cn("h-7 w-7 rounded-md flex items-center justify-center shrink-0 [&>svg]:h-3.5 [&>svg]:w-3.5", variantClasses[variant])}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-foreground leading-none truncate">{value}</p>
        <p className="text-[9px] text-muted-foreground leading-tight mt-0.5 truncate">{label}</p>
      </div>
    </CardContent>
  </Card>
);

export default AdminStatusCard;
