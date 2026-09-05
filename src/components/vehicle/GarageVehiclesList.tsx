import { Car, Trash2 } from "lucide-react";

interface GarageVehiclesListProps {
  vehicles: any[];
  onSelect: (veh: any) => void;
  onDelete: (vehId: string) => void;
}

export const GarageVehiclesList = ({
  vehicles,
  onSelect,
  onDelete,
}: GarageVehiclesListProps) => {
  if (!vehicles || vehicles.length === 0) return null;

  return (
    <div className="px-4 md:px-0 mb-6" dir="rtl">
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm">
        <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
          سياراتك المحفوظة في الكراج
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {vehicles.map((veh: any) => (
            <div
              key={veh.id}
              className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                veh.is_primary
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40 bg-background"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Car
                  className={`w-5 h-5 ${
                    veh.is_primary ? "text-primary" : "text-muted-foreground"
                  }`}
                />
                <div>
                  <p className="text-xs font-bold text-foreground">
                    {veh.make} {veh.model}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    موديل {veh.year} {veh.is_primary && "• الحالية"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onSelect(veh)}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
                >
                  اختيار
                </button>
                <button
                  onClick={() => onDelete(veh.id)}
                  className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GarageVehiclesList;
