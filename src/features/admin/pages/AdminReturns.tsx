import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useReturns, logActivity } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import AdminReturnsStats from "../components/returns/AdminReturnsStats";
import AdminReturnsGrid from "../components/returns/AdminReturnsGrid";
import ReturnActionDialog from "../components/returns/ReturnActionDialog";

const AdminReturns = () => {
  const queryClient = useQueryClient();
  const { data: dbReturns, isLoading } = useReturns();
  const [selected, setSelected] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [search, setSearch] = useState("");
  const [adminNote, setAdminNote] = useState("");
  const [processing, setProcessing] = useState(false);

  const returns = (dbReturns || []).map((r) => ({
    id: r.return_number,
    _dbId: r.id,
    product: r.product_name,
    reason: r.reason,
    status: r.status,
    date: r.created_at.split("T")[0],
    notes: r.notes,
    userId: r.user_id,
    orderId: r.order_id,
  }));

  const debouncedSearch = useDebounce(search, 300);
  const filtered = returns.filter((r) => {
    const matchStatus = statusFilter === "الكل" || r.status === statusFilter;
    const matchSearch =
      (r.id || "").toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      (r.product || "").toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchStatus && matchSearch;
  });

  const pagination = usePagination(filtered, { pageSize: 8 });
  const pending = returns.filter((r) => r.status === "جديد").length;
  const accepted = returns.filter((r) => r.status === "مقبول").length;
  const rejected = returns.filter((r) => r.status === "مرفوض").length;

  const handleSelect = (ret: any) => {
    setSelected(ret);
    setAdminNote(ret.notes || "");
  };

  const handleAction = async (ret: any, action: "مقبول" | "مرفوض") => {
    try {
      setProcessing(true);

      const { data, error } = await supabase.rpc("process_return_action", {
        p_return_id: ret._dbId,
        p_action: action,
        p_notes: adminNote.trim() || null,
      });

      if (error) throw error;

      const result = (data ?? {}) as { inventory_restored?: boolean };

      if (ret.userId) {
        await supabase.from("notifications").insert({
          user_id: ret.userId,
          title: action === "مقبول" ? "تم قبول طلب الإرجاع" : "تم رفض طلب الإرجاع",
          body:
            action === "مقبول"
              ? `تمت الموافقة على طلب الإرجاع رقم ${ret.id}. سيتم استرداد المبلغ خلال 3-5 أيام عمل.`
              : `نعتذر، تعذر قبول طلب الإرجاع رقم ${ret.id}. ${adminNote.trim()}`,
          type: "system",
          target: "user",
          link: "/orders",
        });
      }

      await logActivity(
        action === "مقبول" ? "قبول مرتجع" : "رفض مرتجع",
        "المرتجعات",
        `تم ${action === "مقبول" ? "قبول" : "رفض"} طلب إرجاع ${ret.id}`
      );

      queryClient.invalidateQueries({ queryKey: ["returns"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["inventory_movements"] });

      toast.success(
        action === "مقبول" && result.inventory_restored
          ? `تم قبول وإرجاع مخزون ${ret.id}`
          : action === "مقبول"
          ? `تم قبول ${ret.id}`
          : `تم رفض ${ret.id}`
      );

      setSelected(null);
      setAdminNote("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء معالجة المرتجع";
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  if (isLoading) {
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
          <h1 className="text-lg font-bold text-foreground">إدارة المرتجعات</h1>
          <p className="text-[11px] text-muted-foreground">
            {returns.length} طلب • {pending} بانتظار المراجعة
          </p>
        </div>

        {/* Stats */}
        <AdminReturnsStats
          pendingCount={pending}
          acceptedCount={accepted}
          rejectedCount={rejected}
        />

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-2">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="بحث..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pr-8 h-8 text-xs"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-8 text-xs w-full sm:w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="الكل">الكل</SelectItem>
                  <SelectItem value="جديد">بانتظار</SelectItem>
                  <SelectItem value="مقبول">مقبول</SelectItem>
                  <SelectItem value="مرفوض">مرفوض</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Grid and Pagination */}
        <Card>
          <CardContent className="p-0">
            <AdminReturnsGrid
              data={pagination.paginatedItems}
              onSelect={handleSelect}
            />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        {/* Action Modal */}
        <ReturnActionDialog
          selected={selected}
          adminNote={adminNote}
          setAdminNote={setAdminNote}
          processing={processing}
          onClose={() => setSelected(null)}
          onAction={handleAction}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminReturns;