import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useUserAddresses } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";

export interface CheckoutAddress {
  id: string;
  name: string;
  city: string;
  detail: string;
  phone: string;
  isDefault: boolean;
}

export const useCheckoutAddresses = () => {
  const { user } = useAuth();
  const { data: savedAddresses } = useUserAddresses(user?.id);

  const [addresses, setAddresses] = useState<CheckoutAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("default");

  useEffect(() => {
    if (savedAddresses && savedAddresses.length > 0) {
      setAddresses(
        savedAddresses.map((a) => ({
          id: a.id,
          name: a.recipient_name || a.title,
          city: a.city,
          detail: a.address_detail,
          phone: a.phone,
          isDefault: a.is_default,
        }))
      );
      const def = savedAddresses.find((a) => a.is_default) || savedAddresses[0];
      if (def) setSelectedAddress(def.id);
    } else if (user) {
      supabase
        .from("profiles")
        .select("full_name,phone,city,address")
        .eq("id", user.id)
        .maybeSingle()
        .then(({ data }) => {
          if (data && (data.city || data.address || data.full_name)) {
            setAddresses([
              {
                id: "default",
                name: data.full_name || "العنوان الأساسي",
                city: data.city || "صنعاء",
                detail: data.address || "",
                phone: data.phone || "",
                isDefault: true,
              },
            ]);
          }
        });
    }
  }, [user, savedAddresses]);

  const selectedAddr = addresses.find((a) => a.id === selectedAddress) || addresses[0];

  return { user, addresses, selectedAddress, setSelectedAddress, selectedAddr };
};
