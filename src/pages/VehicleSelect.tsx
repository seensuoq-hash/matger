import { ArrowRight, Search } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { years } from "@/data/products";
import GarageVehiclesList from "@/components/vehicle/GarageVehiclesList";
import VehicleStepProgressBar, { stepTitle } from "@/components/vehicle/VehicleStepProgressBar";
import VehicleSelectionGrid from "@/components/vehicle/VehicleSelectionGrid";
import { useVehicleSelect } from "@/components/vehicle/useVehicleSelect";

const VehicleSelect = () => {
  const {
    step,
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
  } = useVehicleSelect();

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
