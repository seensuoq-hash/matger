import React from "react";
import { Loader2 } from "lucide-react";
import { CustomerType, customerTypes } from "@/data/yemenData";
import { CustomerTypeTerms } from "./CustomerTypeTerms";
import { WorkshopRegistrationFields } from "./WorkshopRegistrationFields";
import { GovernmentRegistrationFields } from "./GovernmentRegistrationFields";
import { WholesaleRegistrationFields } from "./WholesaleRegistrationFields";

interface RegistrationFormData {
  name: string;
  phone: string;
  workshopName: string;
  workshopAddress: string;
  orgName: string;
  officialName: string;
  businessName: string;
  commercialReg: string;
}

interface CustomerRegistrationFormProps {
  selectedType: CustomerType;
  formData: RegistrationFormData;
  setFormData: React.Dispatch<React.SetStateAction<RegistrationFormData>>;
  documentImage: string | null;
  handleDocUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  agreed: boolean;
  setAgreed: React.Dispatch<React.SetStateAction<boolean>>;
  handleSubmit: () => void;
  submitting: boolean;
}

export const CustomerRegistrationForm: React.FC<CustomerRegistrationFormProps> = ({
  selectedType,
  formData,
  setFormData,
  documentImage,
  handleDocUpload,
  agreed,
  setAgreed,
  handleSubmit,
  submitting,
}) => {
  const selectedInfo = customerTypes.find((c) => c.type === selectedType);

  return (
    <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border p-6 md:p-8 space-y-6 animate-fade-in shadow-sm">
      {/* Type Badge */}
      {selectedInfo && (
        <div className="bg-primary/5 rounded-xl p-3 border border-primary/20 flex items-center gap-3">
          <span className="text-2xl">{selectedInfo.icon}</span>
          <div>
            <p className="text-sm font-bold">{selectedInfo.label}</p>
            {selectedInfo.discountPercent > 0 && (
              <p className="text-xs text-success font-semibold">
                خصم {selectedInfo.discountPercent}%
              </p>
            )}
          </div>
        </div>
      )}

      {/* Common Fields */}
      <div className="space-y-3">
        <div>
          <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
            الاسم الكامل *
          </label>
          <input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full h-11 rounded-xl bg-card border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
            placeholder="أدخل اسمك الكامل"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-muted-foreground mb-1.5 block">
            رقم الهاتف *
          </label>
          <div className="flex gap-2">
            <div className="flex items-center gap-1 bg-card border border-border rounded-xl px-3 h-11 shrink-0">
              <span className="text-xs">🇾🇪</span>
              <span className="text-xs font-semibold">+967</span>
            </div>
            <input
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="flex-1 h-11 rounded-xl bg-card border border-border px-3 text-sm outline-none focus:border-primary transition-colors"
              placeholder="7XXXXXXXX"
              type="tel"
              maxLength={9}
            />
          </div>
        </div>
      </div>

      {/* Workshop Fields */}
      {selectedType === "workshop" && (
        <WorkshopRegistrationFields
          workshopName={formData.workshopName}
          onWorkshopNameChange={(val) => setFormData({ ...formData, workshopName: val })}
          workshopAddress={formData.workshopAddress}
          onWorkshopAddressChange={(val) => setFormData({ ...formData, workshopAddress: val })}
        />
      )}

      {/* Government Fields */}
      {selectedType === "government" && (
        <GovernmentRegistrationFields
          orgName={formData.orgName}
          onOrgNameChange={(val) => setFormData({ ...formData, orgName: val })}
          officialName={formData.officialName}
          onOfficialNameChange={(val) => setFormData({ ...formData, officialName: val })}
          documentImage={documentImage}
          onDocUpload={handleDocUpload}
        />
      )}

      {/* Wholesale Fields */}
      {selectedType === "wholesale" && (
        <WholesaleRegistrationFields
          businessName={formData.businessName}
          onBusinessNameChange={(val) => setFormData({ ...formData, businessName: val })}
          commercialReg={formData.commercialReg}
          onCommercialRegChange={(val) => setFormData({ ...formData, commercialReg: val })}
          documentImage={documentImage}
          onDocUpload={handleDocUpload}
        />
      )}

      {/* Terms & Conditions */}
      <CustomerTypeTerms
        selectedType={selectedType}
        agreed={agreed}
        onToggleAgreed={() => setAgreed(!agreed)}
      />

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="w-full bg-primary text-primary-foreground font-bold text-sm py-3.5 rounded-xl active:scale-[0.97] transition-transform shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        {selectedType === "retail" ? "إنشاء الحساب" : "إرسال طلب التسجيل"}
      </button>
    </div>
  );
};

export default CustomerRegistrationForm;
