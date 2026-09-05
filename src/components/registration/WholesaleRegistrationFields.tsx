import React from "react";
import { Upload } from "lucide-react";

interface WholesaleRegistrationFieldsProps {
  businessName: string;
  onBusinessNameChange: (val: string) => void;
  commercialReg: string;
  onCommercialRegChange: (val: string) => void;
  documentImage: string | null;
  onDocUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const WholesaleRegistrationFields: React.FC<WholesaleRegistrationFieldsProps> = ({
  businessName,
  onBusinessNameChange,
  commercialReg,
  onCommercialRegChange,
  documentImage,
  onDocUpload,
}) => {
  return (
    <div className="space-y-3 animate-fade-in">
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
          الاسم التجاري *
        </label>
        <input
          value={businessName}
          onChange={(e) => onBusinessNameChange(e.target.value)}
          className="w-full h-11 rounded-xl bg-card border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
          placeholder="اسم المنشأة التجارية"
        />
      </div>
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
          رقم السجل التجاري *
        </label>
        <input
          value={commercialReg}
          onChange={(e) => onCommercialRegChange(e.target.value)}
          className="w-full h-11 rounded-xl bg-card border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
          placeholder="أدخل رقم السجل التجاري"
        />
      </div>
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
          صورة السجل التجاري
        </label>
        <label className="w-full bg-card border-2 border-dashed border-border rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary transition-colors">
          {documentImage ? (
            <img
              src={documentImage}
              alt="السجل"
              className="w-full h-32 object-contain rounded-lg"
            />
          ) : (
            <>
              <Upload className="w-8 h-8 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">ارفع صورة السجل التجاري</span>
            </>
          )}
          <input
            type="file"
            accept="image/*,.pdf"
            className="hidden"
            onChange={onDocUpload}
          />
        </label>
      </div>
    </div>
  );
};
