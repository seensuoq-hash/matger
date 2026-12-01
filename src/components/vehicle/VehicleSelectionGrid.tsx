import { Car } from "lucide-react";
import { Step } from "./VehicleStepProgressBar";

interface VehicleSelectionGridProps {
  step: Step;
  makes: any[];
  models: string[];
  years: string[];
  selectedMakeName?: string;
  selectedYear: string | null;
  onSelectMake: (id: string) => void;
  onSelectModel: (model: string) => void;
  onSelectYear: (year: string) => void;
}

export const VehicleSelectionGrid = ({
  step,
  makes,
  models,
  years,
  selectedMakeName,
  selectedYear,
  onSelectMake,
  onSelectModel,
  onSelectYear,
}: VehicleSelectionGridProps) => {
  return (
    <div className="px-4 md:px-0 pb-8" dir="rtl">
      {step === "make" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {makes.map((m, i) => (
            <button
              key={m.id}
              onClick={() => onSelectMake(m.id)}
              className={`${makes.length % 2 === 1 && i === makes.length - 1 ? "col-span-2 sm:col-span-1 " : ""}bg-card border border-border rounded-xl p-4 flex flex-col items-center text-center gap-2 shadow-sm hover:border-primary/50 transition-all group animate-fade-in-up stagger-${Math.min(
                i + 1,
                5
              )}`}
            >
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <Car className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.nameEn}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {step === "model" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {models.map((model, i) => (
            <button
              key={model}
              onClick={() => onSelectModel(model)}
              className={`${models.length % 2 === 1 && i === models.length - 1 ? "col-span-2 sm:col-span-1 " : ""}bg-card border border-border rounded-xl p-4 flex flex-col items-center text-center gap-2 shadow-sm hover:border-primary/50 transition-all group animate-fade-in-up stagger-${Math.min(
                i + 1,
                5
              )}`}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <Car className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-bold text-foreground">
                {selectedMakeName} {model}
              </p>
            </button>
          ))}
        </div>
      )}

      {step === "year" && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
          {years.map((year, i) => (
            <button
              key={year}
              onClick={() => onSelectYear(year)}
              className={`bg-card border rounded-xl p-3 text-center shadow-sm hover:border-primary/50 transition-all ${
                selectedYear === year
                  ? "border-2 border-primary bg-primary/5 font-bold"
                  : "border-border"
              } animate-fade-in-up stagger-${Math.min(i + 1, 5)}`}
            >
              <p className="text-sm font-bold text-foreground">{year}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default VehicleSelectionGrid;
