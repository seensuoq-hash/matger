import { SignedUrlImage, SignedUrlLink } from "@/components/shared/SignedUrl";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DollarSign, XCircle } from "lucide-react";

interface QuotePricingDialogProps {
  selectedQuote: any | null;
  priceInput: string;
  setPriceInput: (val: string) => void;
  responseInput: string;
  setResponseInput: (val: string) => void;
  submitting: boolean;
  onClose: () => void;
  onSave: (status: "تم التسعير" | "مرفوض") => void;
}

export const QuotePricingDialog = ({
  selectedQuote,
  priceInput,
  setPriceInput,
  responseInput,
  setResponseInput,
  submitting,
  onClose,
  onSave,
}: QuotePricingDialogProps) => {
  return (
    <Dialog open={!!selectedQuote} onOpenChange={() => !submitting && onClose()}>
      <DialogContent className="max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-sm font-bold">تسعير طلب القطعة</DialogTitle>
        </DialogHeader>
        {selectedQuote && (
          <div className="space-y-3 pt-2 text-xs">
            <div className="p-3 bg-muted/40 rounded-xl space-y-1">
              <p className="font-bold text-sm text-foreground">{selectedQuote.part_name}</p>
              <p className="text-muted-foreground">
                السيارة: {selectedQuote.vehicle_make} {selectedQuote.vehicle_model} ({selectedQuote.vehicle_year})
              </p>
              {selectedQuote.oem && <p className="font-mono">رقم OEM: {selectedQuote.oem}</p>}
              {selectedQuote.notes && (
                <p className="text-[11px] text-muted-foreground">ملاحظات العميل: {selectedQuote.notes}</p>
              )}
              {selectedQuote.photo_url && (
                <div className="pt-2">
                  <SignedUrlLink
                    fileRef={selectedQuote.photo_url}
                    className="block max-h-36 rounded-lg overflow-hidden border"
                  >
                    <SignedUrlImage
                      fileRef={selectedQuote.photo_url}
                      alt="Piece preview"
                      className="w-full h-32 object-cover"
                    />
                  </SignedUrlLink>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <Label className="text-xs">السعر المقترح (ر.س)</Label>
              <Input
                type="number"
                placeholder="مثال: 150"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                className="h-8 text-xs font-bold"
                disabled={submitting}
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs">ملاحظات وتفاصيل التسعير للعميل</Label>
              <Textarea
                placeholder="مثال: متوفر وكالة أصلي شامل الضمان سنة..."
                value={responseInput}
                onChange={(e) => setResponseInput(e.target.value)}
                rows={2}
                className="text-xs"
                disabled={submitting}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                className="flex-1 gap-1 h-8 text-xs bg-primary"
                disabled={submitting}
                onClick={() => onSave("تم التسعير")}
              >
                <DollarSign className="w-3.5 h-3.5" />
                {submitting ? "جاري الحفظ..." : "اعتماد التسعير"}
              </Button>
              <Button
                variant="destructive"
                className="gap-1 h-8 text-xs"
                disabled={submitting}
                onClick={() => onSave("مرفوض")}
              >
                <XCircle className="w-3.5 h-3.5" />
                غير متوفر
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QuotePricingDialog;
