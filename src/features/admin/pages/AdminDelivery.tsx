import { useState } from "react";
import AdminLayout from "../components/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2 } from "lucide-react";
import { yemenExchanges, type StoreAccount } from "@/data/yemenData";
import { useStoreAccounts, useSaveStoreAccounts } from "@/hooks/useStoreAccounts";
import { toast } from "sonner";
import { useDeliveryZones, useUpdateMutation, useExchangeRates, logActivity } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";

import DeliveryZonesTab from "../components/delivery/DeliveryZonesTab";
import ExchangeRatesAdminTab from "../components/delivery/ExchangeRatesAdminTab";
import StoreAccountsAdminTab from "../components/delivery/StoreAccountsAdminTab";

const AdminDelivery = () => {
  const queryClient = useQueryClient();
  const { data: dbZones, isLoading: zonesLoading } = useDeliveryZones();
  const { data: dbRates, isLoading: ratesLoading } = useExchangeRates();
  const updateZone = useUpdateMutation("delivery_zones", { successMessage: "تم تحديث منطقة التوصيل" });

  const [editRates, setEditRates] = useState(false);
  const [rateValues, setRateValues] = useState<Record<string, string>>({});
  const [savingRates, setSavingRates] = useState(false);
  const { data: dbAccounts } = useStoreAccounts();
  const saveAccounts = useSaveStoreAccounts();

  const handleUpdateAccounts = async (updated: StoreAccount[]) => {
    try {
      await saveAccounts.mutateAsync(updated);
      await logActivity("تحديث حسابات الصرافات", "الصرافات", "تم تحديث حسابات تحويل الصرافات");
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء حفظ الحسابات";
      toast.error(message);
    }
  };

  const zones = dbZones || [];
  const currencies = dbRates || [];

  const handleSaveZone = async (zoneId: string, form: { fee: string; freeAbove: string; estimatedDays: string }) => {
    try {
      await updateZone.mutateAsync({
        id: zoneId,
        fee: parseFloat(form.fee) || 0,
        free_above: parseFloat(form.freeAbove) || 500,
        estimated_days: form.estimatedDays || "1-3",
      });
      await logActivity("تحديث التوصيل", "التوصيل", `تم تعديل منطقة التوصيل`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء الحفظ";
      toast.error(message);
    }
  };

  const startEditRates = () => {
    const v: Record<string, string> = {};
    currencies.forEach((c) => {
      v[c.code] = String(c.rate ?? 1);
    });
    setRateValues(v);
    setEditRates(true);
  };

  const handleRateValueChange = (code: string, val: string) => {
    setRateValues((v) => ({ ...v, [code]: val }));
  };

  const handleSaveRates = async () => {
    setSavingRates(true);
    try {
      const updates: any[] = [];
      for (const [code, val] of Object.entries(rateValues)) {
        const num = parseFloat(val);
        if (!isNaN(num) && num > 0) {
          if (code === "SAR") continue;
          const promise = supabase
            .from("exchange_rates")
            .update({
              rate: num,
              updated_at: new Date().toISOString(),
            })
            .eq("code", code);
          updates.push(promise);
        }
      }
      const results = await Promise.all(updates);
      const errors = results.filter((r) => r.error);
      if (errors.length > 0) {
        throw new Error(errors[0].error?.message || "فشل تحديث بعض أسعار الصرف");
      }

      await logActivity("تحديث أسعار الصرف", "العملات", "تم تحديث أسعار الصرف للعملات");
      queryClient.invalidateQueries({ queryKey: ["exchange_rates"] });
      toast.success("تم تحديث أسعار الصرف في قاعدة البيانات بنجاح");
      setEditRates(false);
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء حفظ أسعار الصرف";
      toast.error(message);
    } finally {
      setSavingRates(false);
    }
  };

  if (zonesLoading || ratesLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">التوصيل والعملات</h1>
          <p className="text-[11px] text-muted-foreground">إدارة مناطق التوصيل وأسعار الصرف</p>
        </div>

        <Tabs defaultValue="delivery" className="space-y-3">
          <TabsList className="w-full grid grid-cols-3 h-8">
            <TabsTrigger value="delivery" className="text-[10px]">
              🚚 التوصيل
            </TabsTrigger>
            <TabsTrigger value="currency" className="text-[10px]">
              💱 العملات
            </TabsTrigger>
            <TabsTrigger value="exchanges" className="text-[10px]">
              🏦 الصرافات
            </TabsTrigger>
          </TabsList>

          <TabsContent value="delivery" className="space-y-3">
            <DeliveryZonesTab
              zones={zones}
              onSaveZone={handleSaveZone}
              isSaving={updateZone.isPending}
            />
          </TabsContent>

          <TabsContent value="currency" className="space-y-3">
            <ExchangeRatesAdminTab
              currencies={currencies}
              editRates={editRates}
              rateValues={rateValues}
              onRateValueChange={handleRateValueChange}
              onStartEdit={startEditRates}
              onSaveRates={handleSaveRates}
              savingRates={savingRates}
            />
          </TabsContent>

          <TabsContent value="exchanges" className="space-y-3">
            <StoreAccountsAdminTab
              exchanges={yemenExchanges}
              accounts={dbAccounts || []}
              onUpdateAccounts={handleUpdateAccounts}
            />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminDelivery;