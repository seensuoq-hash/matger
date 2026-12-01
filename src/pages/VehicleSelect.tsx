import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { vehicleMakes, years } from "@/data/products";
import { useAuth } from "@/contexts/AuthContext";
import { useUserVehicles } from "@/hooks/useSupabaseQuery";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import GarageVehiclesList from "@/components/vehicle/GarageVehiclesList";
import VehicleStepProgressBar, { Step, stepTitle } from "@/components/vehicle/VehicleStepProgressBar";
import VehicleSelectionGrid from "@/components/vehicle/VehicleSelectionGrid";

const VehicleSelect = () => {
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

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={handleBack} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">اختيار المركبة</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-border" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">تحديد واختيار السيارة</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            حدد الصانع والموديل وسنة الصنع لمطابقة وتصفية القطع المتوافقة تماماً
          </p>
        </div>
        {step !== "make" && (
          <button
            onClick={handleBack}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
          >
            الرجوع للخطوة السابقة &rarr;
          </button>
        )}
      </div>

      {/* Saved Garage Vehicles */}
      <GarageVehiclesList
        vehicles={garageVehicles || []}
        onSelect={handleSelectFromGarage}
        onDelete={handleDeleteVehicle}
      />

      {/* Progress & Search */}
      <div className="px-4 md:px-0 py-3" dir="rtl">
        <VehicleStepProgressBar step={step} />
        <h2 className="text-lg md:text-xl font-bold mb-4 text-foreground">{stepTitle[step]}</h2>

        <div className="relative mb-6 max-w-md">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 rounded-xl bg-card border border-border pr-9 pl-3 text-sm outline-none focus:border-primary"
            placeholder="بحث..."
            dir="rtl"
          />
        </div>
      </div>

      {/* Selection Grid */}
      <VehicleSelectionGrid
        step={step}
        makes={filteredMakes}
        models={filteredModels}
        years={years}
        selectedMakeName={make?.name}
        selectedYear={selectedYear}
        onSelectMake={handleMakeSelect}
        onSelectModel={handleModelSelect}
        onSelectYear={handleYearSelect}
      />

      {/* Confirm Button */}
      {selectedYear && step === "year" && (
        <div className="bg-card border border-border rounded-2xl p-5 mb-8 max-w-lg shadow-sm" dir="rtl">
          <div className="bg-secondary rounded-xl px-4 py-3 mb-4 text-sm flex items-center justify-between">
            <span className="text-muted-foreground">المركبة المختارة:</span>
            <span className="font-bold text-foreground">
              {make?.name} {selectedModel} {selectedYear}
            </span>
          </div>
          <button
            onClick={handleConfirm}
            className="w-full bg-primary text-primary-foreground font-bold text-sm py-3.5 rounded-xl hover:bg-primary/90 transition-all shadow-md"
          >
            تأكيد اختيار المركبة وعرض القطع المتوافقة
          </button>
        </div>
      )}
    </AppLayout>
  );
};

export default VehicleSelect;
