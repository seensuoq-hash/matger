import { SignedUrlLink } from "@/components/shared/SignedUrl";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ExternalLink, Clock, CheckCircle2, XCircle } from "lucide-react";
import AdminEmptyState from "../AdminEmptyState";

const statusConfig: Record<string, { color: string; icon: any }> = {
  "جديد": { color: "bg-warning/10 text-warning border-warning/20", icon: Clock },
  "تم التسعير": { color: "bg-primary/10 text-primary border-primary/20", icon: CheckCircle2 },
  "مرفوض": { color: "bg-destructive/10 text-destructive border-destructive/20", icon: XCircle },
};

interface AdminQuotesTableProps {
  quotes: any[];
  onOpenDialog: (quote: any) => void;
}

export const AdminQuotesTable = ({ quotes, onOpenDialog }: AdminQuotesTableProps) => {
  if (quotes.length === 0) {
    return (
      <AdminEmptyState
        title="لا توجد طلبات تسعير"
        description="لم يتم تقديم أي طلبات تطابق هذا البحث"
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="text-xs">
            <TableHead className="text-right">القطعة</TableHead>
            <TableHead className="text-right">المركبة</TableHead>
            <TableHead className="text-right">OEM</TableHead>
            <TableHead className="text-right">الكمية</TableHead>
            <TableHead className="text-right">الحالة</TableHead>
            <TableHead className="text-right">السعر المقترح</TableHead>
            <TableHead className="text-right">الصورة</TableHead>
            <TableHead className="text-center">إجراء</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {quotes.map((quote) => {
            const conf = statusConfig[quote.status] || statusConfig["جديد"];
            return (
              <TableRow key={quote.id} className="text-xs hover:bg-muted/30 transition-colors">
                <TableCell className="font-bold text-foreground">{quote.part_name}</TableCell>
                <TableCell>
                  {quote.vehicle_make} {quote.vehicle_model} ({quote.vehicle_year})
                </TableCell>
                <TableCell className="font-mono text-[11px]">{quote.oem || "—"}</TableCell>
                <TableCell>{quote.qty}</TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-0.5 rounded-full font-semibold text-[10px] border ${conf.color}`}
                  >
                    {quote.status}
                  </span>
                </TableCell>
                <TableCell className="font-bold text-primary">
                  {quote.quoted_price ? `${Number(quote.quoted_price).toFixed(2)} ر.س` : "—"}
                </TableCell>
                <TableCell>
                  {quote.photo_url ? (
                    <SignedUrlLink
                      fileRef={quote.photo_url}
                      className="text-primary hover:underline flex items-center gap-1 text-[11px]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> عرض
                    </SignedUrlLink>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell className="text-center">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs px-2"
                    onClick={() => onOpenDialog(quote)}
                  >
                    تسعير / تعديل
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminQuotesTable;
