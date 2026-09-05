import React from "react";

interface WorkshopRegistrationFieldsProps {
  workshopName: string;
  onWorkshopNameChange: (val: string) => void;
  workshopAddress: string;
  onWorkshopAddressChange: (val: string) => void;
}

export const WorkshopRegistrationFields: React.FC<WorkshopRegistrationFieldsProps> = ({
  workshopName,
  onWorkshopNameChange,
  workshopAddress,
  onWorkshopAddressChange,
}) => {
  return (
    <div className="space-y-3 animate-fade-in">
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
          اسم الورشة *
        </label>
        <input
          value={workshopName}
          onChange={(e) => onWorkshopNameChange(e.target.value)}
          className="w-full h-11 rounded-xl bg-card border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
          placeholder="مثال: ورشة الأمان لصيانة السيارات"
        />
      </div>
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
          عنوان الورشة *
        </label>
        <input
          value={workshopAddress}
          onChange={(e) => onWorkshopAddressChange(e.target.value)}
          className="w-full h-11 rounded-xl bg-card border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
          placeholder="المدينة، الشارع، بجوار..."
        />
      </div>
    </div>
  );
};
