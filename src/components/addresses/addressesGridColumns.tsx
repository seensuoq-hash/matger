import { MapPin, Truck } from "lucide-react";
import { deliveryZones } from "@/data/yemenData";
import { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { Address } from "./AddressCard";

interface GetAddressesColumnsOptions {
  formatCurrency: (amount: number) => string;
  onSetDefault: (id: string) => void;
  onRemove: (id: string) => void;
}

export const getAddressesColumns = ({
  formatCurrency,
  onSetDefault,
  onRemove,
}: GetAddressesColumnsOptions): ClientGridColumn<Address>[] => [
  {
    key: "index",
    header: "#",
    width: "w-12",
    align: "center",
    cell: (_, i) => <span className="font-mono text-xs text-muted-foreground">{i + 1}</span>,
  },
  {
    key: "name",
    header: "اسم العنوان",
    sortable: true,
    exportValue: (a) => a.name,
    cell: (a) => (
      <div className="flex items-center gap-2 py-1">
        <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
          <MapPin className="w-3 h-3" />
        </div>
        <span className="font-bold text-xs text-foreground">{a.name}</span>
        {a.isDefault && (
          <span className="text-[9px] font-bold bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">
            افتراضي
          </span>
        )}
      </div>
    ),
  },
  {
    key: "city",
    header: "المدينة / المحافظة",
    width: "w-32",
    sortable: true,
    exportValue: (a) => a.city,
    cell: (a) => <span className="font-semibold text-xs text-foreground">{a.city}</span>,
  },
  {
    key: "detail",
    header: "تفاصيل العنوان والشارع",
    exportValue: (a) => a.detail,
    cell: (a) => (
      <span className="text-xs text-muted-foreground line-clamp-1" title={a.detail}>
        {a.detail}
      </span>
    ),
  },
  {
    key: "phone",
    header: "رقم الهاتف",
    width: "w-32",
    exportValue: (a) => a.phone,
    cell: (a) => (
      <span className="font-mono text-xs text-muted-foreground" dir="ltr">
        <bdi dir="ltr">{a.phone}</bdi>
      </span>
    ),
  },
  {
    key: "deliveryFee",
    header: "رسوم التوصيل",
    width: "w-28",
    align: "center",
    sortable: true,
    exportValue: (a) => {
      const zone = deliveryZones.find((z) => z.city === a.city);
      return zone ? `${zone.fee} SAR` : "-";
    },
    cell: (a) => {
      const zone = deliveryZones.find((z) => z.city === a.city);
      return zone ? (
        <span className="text-xs font-bold text-primary flex items-center justify-center gap-1">
          <Truck className="w-3 h-3" />
          {formatCurrency(zone.fee)}
        </span>
      ) : (
        <span className="text-xs text-muted-foreground">-</span>
      );
    },
  },
  {
    key: "isDefault",
    header: "الافتراضي",
    width: "w-28",
    align: "center",
    sortable: true,
    exportValue: (a) => (a.isDefault ? "نعم" : "لا"),
    cell: (a) =>
      a.isDefault ? (
        <span className="text-[10px] font-bold text-success bg-success/10 border border-success/20 px-2 py-0.5 rounded-full">
          الأساسي ✓
        </span>
      ) : (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSetDefault(a.id);
          }}
          className="text-[10px] font-semibold text-primary hover:underline"
        >
          تعيين كأساسي
        </button>
      ),
  },
  {
    key: "actions",
    header: "إجراءات",
    width: "w-24",
    align: "center",
    cell: (a) => (
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove(a.id);
        }}
        className="text-xs text-destructive hover:underline"
      >
        حذف
      </button>
    ),
  },
];
