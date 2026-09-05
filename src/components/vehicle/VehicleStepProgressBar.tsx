import { Check } from "lucide-react";

export type Step = "make" | "model" | "year";

export const stepTitle: Record<Step, string> = {
  make: "اختر الشركة المصنعة",
  model: "اختر الموديل",
  year: "اختر سنة الصنع",
};

export const stepNum: Record<Step, number> = {
  make: 1,
  model: 2,
  year: 3,
};

interface VehicleStepProgressBarProps {
  step: Step;
}

export const VehicleStepProgressBar = ({ step }: VehicleStepProgressBarProps) => {
  return (
    <div className="flex items-center gap-2 mb-6 max-w-xl">
      {(["make", "model", "year"] as Step[]).map((s, i) => (
        <div key={s} className="flex items-center gap-2 flex-1">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
              stepNum[step] > i + 1
                ? "bg-success text-success-foreground"
                : step === s
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {stepNum[step] > i + 1 ? <Check className="w-4 h-4" /> : i + 1}
          </div>
          <span className="text-xs font-semibold text-foreground hidden sm:inline">
            {stepTitle[s]}
          </span>
          {i < 2 && (
            <div
              className={`h-0.5 flex-1 rounded-full ${
                stepNum[step] > i + 1 ? "bg-success" : "bg-muted"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default VehicleStepProgressBar;
