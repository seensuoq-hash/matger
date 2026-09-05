import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCustomers, useOrders, useUserRoles, useUpdateMutation, logActivity } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import CustomerDetailDialog from "../components/customers/CustomerDetailDialog";
import CustomersTable from "../components/customers/CustomersTable";
import CustomerStatsCards from "../components/customers/CustomerStatsCards";
import CustomerFilterBar from "../components/customers/CustomerFilterBar";
import { type Customer } from "../components/customers/CustomerTypes";

const typeLabels: Record<string, string> = {
  retail: "عادي",
  workshop: "ورشة",
  government: "حكومي",
  wholesale: "جملة",
};

const AdminCustomers = () => {
  const { data: profiles, isLoading } = useCustomers();
  const { data: orders } = useOrders();
  const { data: userRoles } = useUserRoles();
  const updateProfile = useUpdateMutation("profiles", { successMessage: "تم تحديث بيانات العميل" });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("الكل");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const debouncedSearch = useDebounce(search, 300);

  // Build a role lookup map
  const roleByUserId = new Map<string, string>();
  (userRoles || []).forEach((r: any) => {
    roleByUserId.set(r.user_id, r.role);
  });

  // Map DB profiles to Customer interface with real metrics
  const customersList: Customer[] = (profiles || []).map((p) => {
    const userOrders = (orders || []).filter((o) => o.user_id === p.id);
    const totalOrders = userOrders.length;
    const totalSpent = userOrders
      .filter((o) => o.status !== "ملغي")
      .reduce((sum, o) => sum + Number(o.total), 0);

    const systemRole = roleByUserId.get(p.id) as Customer["systemRole"] | undefined;

    return {
      id: p.id,
      name: p.full_name,
      phone: p.phone || "",
      type: p.customer_type,
      typeLabel: typeLabels[p.customer_type] || "عادي",
      city: p.city || "",
      totalOrders,
      totalSpent,
      status: p.status as Customer["status"],
      joinDate: p.created_at.split("T")[0],
      document: p.document_url || undefined,
      systemRole,
    };
  });

  const filtered = customersList.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      c.phone.includes(debouncedSearch);
    const matchType = typeFilter === "الكل" || c.type === typeFilter;
    return matchSearch && matchType;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });

  const handleStatusChange = async (customerId: string, status: Customer["status"]) => {
    try {
      await updateProfile.mutateAsync({ id: customerId, status } as any);
      await logActivity("تحديث عميل", "العملاء", `تغيير حالة العميل إلى ${status}`);
      if (status === "نشط") {
        await supabase.from("notifications").insert({
          user_id: customerId,
          title: "تم توثيق وتفعيل حسابك!",
          body: "تهانينا! تمت مراجعة مستنداتك وتفعيل حسابك بنجاح.",
          type: "info",
          target: "user",
          link: "/profile",
        });
      }
      if (selectedCustomer?.id === customerId) setSelectedCustomer({ ...selectedCustomer, status });
    } catch (err) {
      console.error("Failed to update customer status:", err);
    }
  };

  const handleChangeType = async (customerId: string, type: string) => {
    try {
      await updateProfile.mutateAsync({ id: customerId, customer_type: type } as any);
      await logActivity("ترقية فئة عميل", "العملاء", `تغيير فئة العميل إلى ${type}`);
      await supabase.from("notifications").insert({
        user_id: customerId,
        title: "تمت ترقية فئة حسابك!",
        body: `تم اعتماد فئة (${typeLabels[type] || type}) لحسابك مع الخصومات المعتمدة.`,
        type: "promo",
        target: "user",
        link: "/profile",
      });
      if (selectedCustomer?.id === customerId) {
        setSelectedCustomer({ ...selectedCustomer, type, typeLabel: typeLabels[type] || type });
      }
    } catch (err) {
      console.error("Failed to change customer type:", err);
    }
  };

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="space-y-3">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-64" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">إدارة العملاء</h1>
          <p className="text-[11px] text-muted-foreground">{customersList.length} عميل مسجل</p>
        </div>

        {/* Stats */}
        <CustomerStatsCards
          totalCount={customersList.length}
          activeCount={customersList.filter((c) => c.status === "نشط").length}
          bannedCount={customersList.filter((c) => c.status === "محظور").length}
        />

        {/* Filters */}
        <CustomerFilterBar
          search={search}
          setSearch={setSearch}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
        />

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            <CustomersTable customers={pagination.paginatedItems} onView={setSelectedCustomer} />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        {/* Customer Detail Dialog */}
        <CustomerDetailDialog
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
          onActivate={(id) => handleStatusChange(id, "نشط")}
          onSuspend={(id) => handleStatusChange(id, "معلق")}
          onBan={(c) => handleStatusChange(c.id, "محظور")}
          onChangeType={handleChangeType}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminCustomers;