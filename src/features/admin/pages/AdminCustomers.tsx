import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Search } from "lucide-react";
import { customerTypes } from "@/data/yemenData";
import { toast } from "sonner";
import { Customer, initialCustomers } from "../components/customers/CustomerTypes";
import CustomersTable from "../components/customers/CustomersTable";
import CustomerDetailDialog from "../components/customers/CustomerDetailDialog";

const AdminCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("الكل");
  const [selected, setSelected] = useState<Customer | null>(null);
  const [banTarget, setBanTarget] = useState<Customer | null>(null);

  const debouncedSearch = useDebounce(search, 300);
  const filtered = customers.filter((c) => {
    const matchSearch = c.name.includes(debouncedSearch) || c.phone.includes(debouncedSearch);
    const matchType = typeFilter === "الكل" || c.type === typeFilter;
    return matchSearch && matchType;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });
  const typeCounts = { retail: customers.filter(c => c.type === "retail").length, workshop: customers.filter(c => c.type === "workshop").length, government: customers.filter(c => c.type === "government").length, wholesale: customers.filter(c => c.type === "wholesale").length };

  const handleActivate = (id: string) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, status: "نشط" } : c));
    setSelected(prev => prev && prev.id === id ? { ...prev, status: "نشط" } : prev);
    toast.success("تم تفعيل الحساب بنجاح");
  };
  const handleSuspend = (id: string) => {
    setCustomers(prev => prev.map(c => c.id === id ? { ...c, status: "معلق" } : c));
    setSelected(prev => prev && prev.id === id ? { ...prev, status: "معلق" } : prev);
    toast.success("تم تعليق الحساب");
  };
  const handleBan = () => {
    if (!banTarget) return;
    setCustomers(prev => prev.map(c => c.id === banTarget.id ? { ...c, status: "محظور" } : c));
    setSelected(prev => prev && prev.id === banTarget.id ? { ...prev, status: "محظور" } : prev);
    toast.success(`تم حظر "${banTarget.name}"`);
    setBanTarget(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div>
          <h1 className="text-lg font-bold text-foreground">إدارة العملاء</h1>
          <p className="text-[11px] text-muted-foreground">{customers.length} عميل مسجل</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {customerTypes.map((ct) => (
            <Card key={ct.type} className="cursor-pointer hover:shadow-sm transition-shadow" onClick={() => setTypeFilter(ct.type)}>
              <CardContent className="p-2 text-center">
                <span className="text-xl">{ct.icon}</span>
                <p className="text-base font-bold text-foreground mt-0.5">{typeCounts[ct.type as keyof typeof typeCounts]}</p>
                <p className="text-[9px] text-muted-foreground">{ct.label}</p>
                <p className="text-[9px] text-primary font-medium">خصم {ct.discountPercent}%</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card><CardContent className="p-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input placeholder="بحث بالاسم أو رقم الهاتف..." value={search} onChange={(e) => setSearch(e.target.value)} className="pr-8 h-8 text-xs" />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-32 h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="الكل">الكل</SelectItem>
                {customerTypes.map((ct) => <SelectItem key={ct.type} value={ct.type}>{ct.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent></Card>

        <Card>
          <CardContent className="p-0">
            <CustomersTable customers={pagination.paginatedItems} onView={setSelected} />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        <CustomerDetailDialog customer={selected} onClose={() => setSelected(null)} onActivate={handleActivate} onSuspend={handleSuspend} onBan={setBanTarget} />

        <AlertDialog open={!!banTarget} onOpenChange={() => setBanTarget(null)}>
          <AlertDialogContent dir="rtl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-sm">تأكيد الحظر</AlertDialogTitle>
              <AlertDialogDescription className="text-xs">هل أنت متأكد من حظر "{banTarget?.name}"؟</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-row-reverse gap-2">
              <AlertDialogCancel className="h-8 text-xs">إلغاء</AlertDialogCancel>
              <AlertDialogAction onClick={handleBan} className="bg-destructive text-destructive-foreground hover:bg-destructive/90 h-8 text-xs">حظر</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
};

export default AdminCustomers;
