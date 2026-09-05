import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { StoreInfo, StoreInfoSection } from "./StoreInfoSection";
import { StoreSocialsSection } from "./StoreSocialsSection";

export type { StoreInfo };

interface Props {
  storeInfo: StoreInfo;
  setStoreInfo: React.Dispatch<React.SetStateAction<StoreInfo>>;
  socials: Record<string, string>;
  setSocials: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

const StoreSettings = ({ storeInfo, setStoreInfo, socials, setSocials }: Props) => {
  const [savingSection, setSavingSection] = useState<string | null>(null);

  const handleSave = async (section: string) => {
    setSavingSection(section);
    try {
      if (section === "معلومات المتجر") {
        const { error } = await supabase
          .from("store_settings")
          .upsert({ key: "store_info", value: storeInfo as any }, { onConflict: "key" });
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("store_settings")
          .upsert({ key: "socials", value: socials as any }, { onConflict: "key" });
        if (error) throw error;
      }
      toast.success(`تم حفظ ${section} بنجاح`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء الحفظ";
      toast.error(message);
    } finally {
      setSavingSection(null);
    }
  };

  const updStoreInfo = (key: string, val: string) => setStoreInfo((s) => ({ ...s, [key]: val }));
  const updSocial = (key: string, val: string) => setSocials((s) => ({ ...s, [key]: val }));

  return (
    <div className="space-y-4">
      <StoreInfoSection
        storeInfo={storeInfo}
        onUpdate={updStoreInfo}
        onSave={() => handleSave("معلومات المتجر")}
        isSaving={savingSection === "معلومات المتجر"}
      />
      <StoreSocialsSection
        socials={socials}
        onUpdateSocial={updSocial}
        onSave={() => handleSave("روابط التواصل")}
        isSaving={savingSection === "روابط التواصل"}
      />
    </div>
  );
};

export default StoreSettings;