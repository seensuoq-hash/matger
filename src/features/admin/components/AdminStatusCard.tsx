import { Card, CardContent } from "@/components/ui/card";

interface StatusBadgeProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  variant?: "default" | "success" | "warning" | "danger";
  borderHighlight?: boolean;
}

const variantClasses: Record<string, string> = {
  default: "text-primary",
  success: "text-primary",
  warning: "text-warning",
  danger: "text-destructive",
};

const AdminStatusCard = ({ icon, value, label, variant = "default", borderHighlight }: StatusBadgeProps) => (
  <Card className={borderHighlight ? (variant === "warning" ? "border-warning/40" : variant === "danger" ? "border-destructive/50" : "") : ""}>
    <CardContent className="p-3 text-center">
      <div className={`h-4 w-4 mx-auto mb-1 ${variantClasses[variant]}`}>{icon}</div>
      <p className="text-base font-bold text-foreground">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </CardContent>
  </Card>
);

export default AdminStatusCard;
