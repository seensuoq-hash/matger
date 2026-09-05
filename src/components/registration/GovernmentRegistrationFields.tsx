import React from "react";
import { Upload } from "lucide-react";

interface GovernmentRegistrationFieldsProps {
  orgName: string;
  onOrgNameChange: (val: string) => void;
  officialName: string;
  onOfficialNameChange: (val: string) => void;
  documentImage: string | null;
  onDocUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const GovernmentRegistrationFields: React.FC<GovernmentRegistrationFieldsProps> = ({
  orgName,
  onOrgNameChange,
  officialName,
  onOfficialNameChange,
  documentImage,
  onDocUpload,
}) => {
  return (
    <div className="space-y-3 animate-fade-in">
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
          اسم المؤسسة الحكومية *
        </label>
        <input
          value={orgName}
          onChange={(e) => onOrgNameChange(e.target.value)}
          className="w-full h-11 rounded-xl bg-card border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
          placeholder="مثال: وزارة النقل"
        />
      </div>
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
          اسم المسؤول *
        </label>
        <input
          value={officialName}
          onChange={(e) => onOfficialNameChange(e.target.value)}
          className="w-full h-11 rounded-xl bg-card border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
          placeholder="اسم المسؤول المخوّل بالتعامل"
        />
      </div>
      <div>
        <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
          المستند الرسمي المختوم *
        </label>
        <label className="w-full bg-card border-2 border-dashed border-warning rounded-xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:border-primary transition-colors">
          {documentImage ? (
            <img
              src={documentImage}
              alt="المستند"
              className="w-full h-32 object-contain rounded-lg"
            />
          ) : (
            <>
              <Upload className="w-8 h-8 text-warning" />
              <span className="text-xs text-muted-foreground text-center">
                ارفع صورة المستند المختوم من المؤسسة الحكومية
              </span>
              <span className="text-[10px] text-warning font-semibold">
                مطلوب لضمان الحقوق في حال تغيير المسؤول
              </span>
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
