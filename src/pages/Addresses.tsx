import { useState, useMemo } from "react";
import { MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { deliveryZones } from "@/data/yemenData";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useAuth } from "@/contexts/AuthContext";
import { useUserAddresses, useInsertMutation, useDeleteMutation } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import ClientDataGrid from "@/components/ui/ClientDataGrid";
import AddressCard, { Address } from "@/components/addresses/AddressCard";
import AddressForm from "@/components/addresses/AddressForm";
import { getAddressesColumns } from "@/components/addresses/addressesGridColumns";
import { AddressesHeader } from "@/components/addresses/AddressesHeader";
import { toast } from "sonner";

const yemenCities = deliveryZones.map((z) => z.city);

const Addresses = () => {
  const navigate = useNavigate();
  const { format } = useCurrency();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { data: dbAddresses } = useUserAddresses(user?.id);
  const insertMutation = useInsertMutation("user_addresses", { successMessage: "تم حفظ العنوان بنجاح" });
  const deleteMutation = useDeleteMutation("user_addresses", { successMessage: "تم حذف العنوان" });

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", city: "صنعاء", detail: "", phone: "" });
  const [viewMode, setViewMode] = useState<"cards" | "grid">("cards");

  const addresses: Address[] = (dbAddresses || []).map((a) => ({
    id: a.id,
    name: a.title,
    city: a.city,
    detail: a.address_detail,
    phone: a.phone,
    isDefault: a.is_default,
  }));

  const setDefault = async (id: string) => {
    if (!user) return;
    try {
      await supabase.from("user_addresses").update({ is_default: false }).eq("user_id", user.id);
      await supabase.from("user_addresses").update({ is_default: true }).eq("id", id);
      queryClient.invalidateQueries({ queryKey: ["user_addresses", user.id] });
      toast.success("تم تعيين العنوان الأساسي");
    } catch {
      toast.error("حدث خطأ أثناء التحديث");
    }
  };

  const removeAddress = (id: string) => {
    deleteMutation.mutate(id);
  };

  const addAddress = () => {
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      return;
    }
    if (!form.name.trim() || !form.detail.trim() || !form.phone.trim()) {
      toast.error("يرجى إكمال جميع الحقول المطلوبة");
      return;
    }
    insertMutation.mutate({
      user_id: user.id,
      title: form.name.trim(),
      recipient_name: form.name.trim(),
      city: form.city,
      address_detail: form.detail.trim(),
      phone: form.phone.trim(),
      is_default: addresses.length === 0,
    });
    setForm({ name: "", city: "صنعاء", detail: "", phone: "" });
    setShowForm(false);
  };

  const gridColumns = useMemo(
    () =>
      getAddressesColumns({
        formatCurrency: format,
        onSetDefault: setDefault,
        onRemove: removeAddress,
      }),
    [format]
  );

  return (
    <AppLayout>
      <AddressesHeader
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        showForm={showForm}
        onToggleForm={() => setShowForm(!showForm)}
        navigate={navigate}
      />

      <div className="space-y-6" dir="rtl">
        {/* Add Form */}
        {showForm && (
          <AddressForm
            form={form}
            onChange={setForm}
            onSubmit={addAddress}
            onCancel={() => setShowForm(false)}
            cities={yemenCities}
          />
        )}

        {/* Address List in Responsive Grid or Excel DataGrid */}
        {viewMode === "grid" ? (
          <div className="pb-10">
            <ClientDataGrid
              title="دليل عناوين التوصيل المسجلة"
              subtitle="جدول إكسل كامل لإدارة العناوين والمدن وأرقام التواصل مع التصدير"
              columns={gridColumns}
              data={addresses}
              rowKey={(a) => a.id}
              searchable={true}
              searchPlaceholder="بحث في العناوين أو المدن أو الهواتف..."
              searchFilter={(a, term) =>
                a.name.toLowerCase().includes(term) ||
                a.city.toLowerCase().includes(term) ||
                a.detail.toLowerCase().includes(term) ||
                a.phone.includes(term)
              }
              enableExport={true}
              exportFileName={`عناوين_التوصيل_${new Date().toISOString().slice(0, 10)}`}
              compact={true}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {addresses.map((addr) => (
              <AddressCard
                key={addr.id}
                addr={addr}
                onSetDefault={setDefault}
                onRemove={removeAddress}
                formatCurrency={format}
              />
            ))}
          </div>
        )}

        {addresses.length === 0 && !showForm && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <MapPin className="w-8 h-8 text-muted-foreground/40" />
            </div>
            <h3 className="text-lg font-bold mb-1">لا توجد عناوين محفوظة</h3>
            <p className="text-sm text-muted-foreground mb-6">أضف عنوانك الأول لتسهيل وسرعة شحن طلباتك المستقبلية</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-primary text-primary-foreground font-bold text-sm px-8 py-3.5 rounded-xl hover:bg-primary/90 transition-all shadow-md"
            >
              إضافة عنوان جديد
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Addresses;
