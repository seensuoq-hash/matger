import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { vehicleMakes } from "@/data/products";
import { useAuth } from "@/contexts/AuthContext";
import { useUserVehicles } from "@/hooks/useSupabaseQuery";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Step } from "@/components/vehicle/VehicleStepProgressBar";

export const useVehicleSelect = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("make");
  const [selectedMake, setSelectedMake] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const make = vehicleMakes.find((m) => m.id === selectedMake);

  const handleMakeSelect = (id: string) => {
    setSelectedMake(id);
    setSelectedModel(null);
    setSelectedYear(null);
    setStep("model");
    setSearch("");
  };

  const handleModelSelect = (model: string) => {
    setSelectedModel(model);
    setStep("year");
    setSearch("");
  };

  const handleYearSelect = (year: string) => {
    setSelectedYear(year);
  };

  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { data: garageVehicles } = useUserVehicles(user?.id);

  const handleSelectFromGarage = async (veh: any) => {
    const vehicleData = {
      make: veh.make,
      model: veh.model,
      year: veh.year,
    };
    localStorage.setItem("selected_vehicle", JSON.stringify(vehicleData));
    if (user) {
      await supabase.from("user_vehicles").update({ is_primary: false }).eq("user_id", user.id);
      await supabase.from("user_vehicles").update({ is_primary: true }).eq("id", veh.id);
      queryClient.invalidateQueries({ queryKey: ["user_vehicles", user.id] });
    }
    toast.success(`تم تفعيل سيارتك: ${veh.make} ${veh.model} (${veh.year})`);
    navigate("/");
  };

  const handleDeleteVehicle = async (vehId: string) => {
    if (!user) return;
    await supabase.from("user_vehicles").delete().eq("id", vehId);
    queryClient.invalidateQueries({ queryKey: ["user_vehicles", user.id] });
    toast.success("تمت إزالة السيارة من الكراج");
  };

  const handleConfirm = async () => {
    if (!selectedMake || !selectedModel || !selectedYear) return;
    const vehicleData = {
      make: make?.name || selectedMake,
      model: selectedModel,
      year: selectedYear,
    };
    localStorage.setItem("selected_vehicle", JSON.stringify(vehicleData));

    if (user) {
      try {
        const { data: existing } = await supabase
          .from("user_vehicles")
          .select("id")
          .eq("user_id", user.id)
          .eq("make", vehicleData.make)
          .eq("model", vehicleData.model)
          .eq("year", vehicleData.year)
          .maybeSingle();

        await supabase.from("user_vehicles").update({ is_primary: false }).eq("user_id", user.id);

        if (existing) {
          await supabase.from("user_vehicles").update({ is_primary: true }).eq("id", existing.id);
        } else {
          await supabase.from("user_vehicles").insert({
            user_id: user.id,
            make: vehicleData.make,
            model: vehicleData.model,
            year: vehicleData.year,
            is_primary: true,
          });
        }
        queryClient.invalidateQueries({ queryKey: ["user_vehicles", user.id] });
      } catch (err) {
        console.error("Failed to save vehicle to garage", err);
      }
    }
    toast.success(`تم اختيار سيارتك: ${vehicleData.make} ${vehicleData.model} (${vehicleData.year}) بنجاح`);
    navigate("/");
  };

  const handleBack = () => {
    if (step === "model") {
      setStep("make");
      setSearch("");
    } else if (step === "year") {
      setStep("model");
      setSearch("");
    } else {
      navigate(-1);
    }
  };

  const filteredMakes = search
    ? vehicleMakes.filter((m) => m.name.includes(search) || m.nameEn.toLowerCase().includes(search.toLowerCase()))
    : vehicleMakes;

  const filteredModels = make
    ? search
      ? make.models.filter((m) => m.includes(search))
      : make.models
    : [];

  return {
    step,
    selectedMake,
    selectedModel,
    selectedYear,
    search,
    setSearch,
    make,
    garageVehicles,
    filteredMakes,
    filteredModels,
    handleMakeSelect,
    handleModelSelect,
    handleYearSelect,
    handleSelectFromGarage,
    handleDeleteVehicle,
    handleConfirm,
    handleBack,
  };
};
