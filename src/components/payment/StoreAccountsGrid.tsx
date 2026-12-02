import { useMemo } from "react";
import ClientDataGrid, { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { yemenExchanges, StoreAccount } from "@/data/yemenData";
import { useStoreAccounts } from "@/hooks/useStoreAccounts";

interface StoreAccountsGridProps {
  onSelectExchange: (exchangeId: string) => void;
}

export const StoreAccountsGrid = ({ onSelectExchange }: StoreAccountsGridProps) => {
  const { data: storeAccounts = [] } = useStoreAccounts();
  const gridColumns: ClientGridColumn<StoreAccount>[] = useMemo(
    () => [
      {
        key: "index",
        header: "#",
        width: "w-12",
        align: "center",
        cell: (_, i) => <span className="font-mono text-xs text-muted-foreground">{i + 1}</span>,
      },
      {
        key: "exchange",
        header: "شبكة الصرافة / البنك",
        sortable: true,
        exportValue: (a) =>
          yemenExchanges.find((e) => e.id === a.exchangeId)?.name || a.exchangeId,
        cell: (a) => {
          const ex = yemenExchanges.find((e) => e.id === a.exchangeId);
          return (
            <div className="flex items-center gap-2 py-1">
              <span className="text-xl">{ex?.logo || "🏦"}</span>
              <span className="font-bold text-xs text-foreground">
                {ex?.name || a.exchangeId}
              </span>
            </div>
          );
        },
      },
      {
        key: "accountName",
        header: "اسم صاحب الحساب / المستلم",
        sortable: true,
        exportValue: (a) => a.accountName,
        cell: (a) => (
          <span className="text-xs font-semibold text-foreground">{a.accountName}</span>
        ),
      },
      {
        key: "accountNumber",
        header: "رقم الحساب",
        width: "w-40",
        sortable: true,
        exportValue: (a) => a.accountNumber,
        cell: (a) => (
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs font-bold text-primary">
              {a.accountNumber}
            </span>
          </div>
        ),
      },
      {
        key: "phone",
        header: "رقم هاتف الحوالة",
        width: "w-36",
        sortable: true,
        exportValue: (a) => a.phone,
        cell: (a) => (
          <div className="flex items-center gap-1.5" dir="ltr">
            <bdi dir="ltr" className="font-mono text-xs text-muted-foreground">+967 {a.phone}</bdi>
          </div>
        ),
      },
      {
        key: "actions",
        header: "إجراءات",
        width: "w-28",
        align: "center",
        cell: (a) => (
          <button
            onClick={() => onSelectExchange(a.exchangeId)}
            className="text-[11px] font-semibold text-primary hover:underline px-2 py-1 rounded hover:bg-primary/10 transition-colors"
          >
            تحديد للدفع
          </button>
        ),
      },
    ],
    [onSelectExchange]
  );

  if (storeAccounts.length === 0) {
    return (
      <div className="bg-card rounded-2xl border border-border p-6 text-center shadow-sm">
        <p className="text-sm font-bold text-foreground">حسابات التحويل غير متاحة حالياً</p>
        <p className="text-xs text-muted-foreground mt-1">
          لم يتم ضبط حسابات الصرافات بعد. للمساعدة تواصل معنا من صفحة المحادثة.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
      <ClientDataGrid
        title="دليل أرقام حسابات المتجر المعتمدة في اليمن"
        subtitle="جدول إكسل تفاعلي لجميع شبكات الصرافة والبنوك الشريكة مع إمكانية التصدير والنسخ السريع"
        columns={gridColumns}
        data={storeAccounts}
        rowKey={(a) => a.exchangeId}
        searchable={true}
        searchPlaceholder="بحث عن شبكة صرافة أو بنك..."
        enableExport={true}
        exportFileName={`حسابات_متجر_قطع_الغيار_${new Date().toISOString().slice(0, 10)}`}
        compact={true}
      />
    </div>
  );
};

export default StoreAccountsGrid;
