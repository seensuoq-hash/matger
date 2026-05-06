import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminEmptyState from "../components/AdminEmptyState";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Users, UserCheck, UserX } from "lucide-react";
import { useCustomers, useUpdateMutation, logActivity } from "@/hooks/useSupabaseQuery";
import CustomerDetailDialog from "../components/customers/CustomerDetailDialog";
import CustomersTable from "../components/customers/CustomersTable";
import { statusColors, type Customer } from "../components/customers/CustomerTypes";

const typeLabels: Record<string, string> = { retail: "عادي", workshop: "ورشة", government: "حكومي", wholesale: "جملة" };

const AdminCustomers = () => {
  const { data: profiles, isLoading } = useCustomers();
  const updateProfile = useUpdateMutation("profiles", { successMessage: "تم تحديث بيانات العميل" });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("الكل");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const debouncedSearch = useDebounce(search, 300);

  // Map DB profiles to Customer interface
  const customersList: Customer[] = (profiles || []).map(p => ({
    id: p.id, name: p.full_name, phone: p.phone || "", type: p.customer_type,
    typeLabel: typeLabels[p.customer_type] || "عادي", city: p.city || "",
    totalOrders: 0, totalSpent: 0, status: p.status as Customer["status"],
    joinDate: p.created_at.split("T")[0], document: p.document_url || undefined,
  }));

  const filtered = customersList.filter((c) => {
    const matchSearch = c.name.includes(debouncedSearch) || c.phone.includes(debouncedSearch);
    const matchType = typeFilter === "الكل" || c.type === typeFilter;
    return matchSearch && matchType;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });

  const handleStatusChange = (customerId: string, status: Customer["status"]) => {
    updateProfile.mutate({ id: customerId, status } as any);
    logActivity("تحديث عميل", "العملاء", `تغيير حالة العميل إلى ${status}`);
    if (selectedCustomer?.id === customerId) setSelectedCustomer({ ...selectedCustomer, status });
  };

  if (isLoading) return <AdminLayout><div className="space-y-3"><Skeleton className="h-8 w-48" /><Skeleton className="h-64" /></div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">إدارة العملاء</h1>
          <p className="text-[11px] text-muted-foreground">{customersList.length} عميل مسجل</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Card><CardContent className="p-2 text-center"><Users className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{customersList.length}</p><p className="text-[9px] text-muted-foreground">الإجمالي</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><UserCheck className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{customersList.filter(c => c.status === "نشط").length}</p><p className="text-[9px] text-muted-foreground">نشط</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><UserX className="h-4 w-4 text-destructive mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{customersList.filter(c => c.status === "محظور").length}</p><p className="text-[9px] text-muted-foreground">محظور</p></CardContent></Card>
        </div>

        <Card><CardContent className="p-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1"><Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" /><Input placeholder="بحث بالاسم أو الهاتف..." value={search} onChange={(e) => setSearch(e.target.value)} className="pr-8 h-8 text-xs" /></div>
            <Select value={typeFilter} onValueChange={setTypeFilter}><SelectTrigger className="w-full sm:w-28 h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="الكل">الكل</SelectItem><SelectItem value="retail">عادي</SelectItem><SelectItem value="workshop">ورشة</SelectItem><SelectItem value="government">حكومي</SelectItem><SelectItem value="wholesale">جملة</SelectItem></SelectContent></Select>
          </div>
        </CardContent></Card>

        <Card>
          <CardContent className="p-0">
            <CustomersTable customers={pagination.paginatedItems} onView={setSelectedCustomer} />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        <CustomerDetailDialog
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
          onActivate={(id) => handleStatusChange(id, "نشط")}
          onSuspend={(id) => handleStatusChange(id, "معلق")}
          onBan={(c) => handleStatusChange(c.id, "محظور")}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminCustomers;
