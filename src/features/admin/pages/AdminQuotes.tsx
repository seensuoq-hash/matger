import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2 } from "lucide-react";
import { useQuoteRequests, logActivity } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import AdminQuotesStats from "../components/quotes/AdminQuotesStats";
import AdminQuotesTable from "../components/quotes/AdminQuotesTable";
import QuotePricingDialog from "../components/quotes/QuotePricingDialog";

const AdminQuotes = () => {
  const queryClient = useQueryClient();
  const { data: dbQuotes, isLoading } = useQuoteRequests();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("الكل");
  const [selectedQuote, setSelectedQuote] = useState<any>(null);
  const [priceInput, setPriceInput] = useState("");
  const [responseInput, setResponseInput] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const debouncedSearch = useDebounce(search, 300);
  const quotes = dbQuotes || [];

  const filtered = quotes.filter((q) => {
    const matchStatus = statusFilter === "الكل" || q.status === statusFilter;
    const term = debouncedSearch.toLowerCase();
    const matchSearch =
      (q.part_name || "").toLowerCase().includes(term) ||
      (q.oem && q.oem.toLowerCase().includes(term)) ||
      (q.vehicle_make || "").toLowerCase().includes(term) ||
      (q.vehicle_model || "").toLowerCase().includes(term);
    return matchStatus && matchSearch;
  });

  const pagination = usePagination(filtered, { pageSize: 8 });
  const pendingCount = quotes.filter((q) => q.status === "جديد").length;
  const pricedCount = quotes.filter((q) => q.status === "تم التسعير").length;
  const rejectedCount = quotes.filter((q) => q.status === "مرفوض").length;

  const handleOpenDialog = (quote: any) => {
    setSelectedQuote(quote);
    setPriceInput(quote.quoted_price ? String(quote.quoted_price) : "");
    setResponseInput(quote.admin_response || "");
  };

  const handleSaveQuote = async (status: "تم التسعير" | "مرفوض") => {
    if (!selectedQuote) return;
    if (status === "تم التسعير" && (!priceInput || parseFloat(priceInput) <= 0)) {
      toast.error("يرجى إدخال السعر المقترح للقطعة");
      return;
    }

    setSubmitting(true);
    try {
      const price = status === "تم التسعير" ? parseFloat(priceInput) : null;

      const { error } = await supabase
        .from("quote_requests")
        .update({
          status,
          quoted_price: price,
          admin_response: responseInput.trim() || null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", selectedQuote.id);

      if (error) throw error;

      if (selectedQuote.user_id) {
        await supabase.from("notifications").insert({
          user_id: selectedQuote.user_id,
          title: status === "تم التسعير" ? "تم تسعير طلبك!" : "تحديث حول طلب التسعير",
          body:
            status === "تم التسعير"
              ? `تم تحديد سعر القطعة "${selectedQuote.part_name}": ${price} ر.س. ${responseInput.trim()}`
              : `نعتذر، تعذر توفير القطعة "${selectedQuote.part_name}". ${responseInput.trim()}`,
          type: "info",
          target: "user",
          link: "/quote-request",
        });
      }

      await logActivity("تسعير طلب خاص", "الطلبات", `تم ${status} للقطعة "${selectedQuote.part_name}"`);
      queryClient.invalidateQueries({ queryKey: ["quote_requests"] });
      toast.success(status === "تم التسعير" ? "تم تسعير الطلب وإرسال الإشعار بنجاح" : "تم تحديث حالة الطلب");
      setSelectedQuote(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء حفظ التسعير";
      toast.error(message);
    } finally {
      setSubmitting(false);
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
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">طلبات التسعير المخصصة</h1>
          <p className="text-xs text-muted-foreground">
            {quotes.length} طلب • {pendingCount} بانتظار التسعير
          </p>
        </div>

        {/* Stats */}
        <AdminQuotesStats
          pendingCount={pendingCount}
          pricedCount={pricedCount}
          rejectedCount={rejectedCount}
        />

        {/* Filter & Search */}
        <Card>
          <CardContent className="p-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="بحث باسم القطعة أو OEM أو نوع السيارة..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pr-8 h-8 text-xs"
                />
              </div>
              <div className="flex gap-1 overflow-x-auto">
                {["الكل", "جديد", "تم التسعير", "مرفوض"].map((st) => (
                  <Button
                    key={st}
                    variant={statusFilter === st ? "default" : "outline"}
                    size="sm"
                    className="h-8 text-xs px-2.5 shrink-0"
                    onClick={() => setStatusFilter(st)}
                  >
                    {st}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quotes Table */}
        <Card>
          <CardContent className="p-0">
            <AdminQuotesTable
              quotes={pagination.paginatedItems}
              onOpenDialog={handleOpenDialog}
            />
          </CardContent>
          {pagination.totalPages > 1 && <AdminTablePagination {...pagination} />}
        </Card>

        {/* Pricing Dialog */}
        <QuotePricingDialog
          selectedQuote={selectedQuote}
          priceInput={priceInput}
          setPriceInput={setPriceInput}
          responseInput={responseInput}
          setResponseInput={setResponseInput}
          submitting={submitting}
          onClose={() => setSelectedQuote(null)}
          onSave={handleSaveQuote}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminQuotes;