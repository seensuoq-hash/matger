import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface StoreInfoFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  mono?: boolean;
  dir?: "ltr" | "rtl";
}

export const StoreInfoField: React.FC<StoreInfoFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  icon,
  mono = false,
  dir,
}) => (
  <div className="space-y-1.5">
    <Label className={`text-xs font-medium${icon ? " flex items-center gap-1" : ""}`}>
      {icon}
      {label}
    </Label>
    <Input
      className={`h-8 text-xs${mono ? " font-mono" : ""}`}
      dir={dir}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  </div>
);
