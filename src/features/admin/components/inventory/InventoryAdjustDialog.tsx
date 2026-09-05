import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PackagePlus, PackageMinus } from "lucide-react";

interface InventoryAdjustDialogProps {
  adjustDialog: any | null;
  onClose: () => void;
  adjustType: "إضافة" | "خصم";
  setAdjustType: (val: "إضافة" | "خصم") => void;
  adjustQty: string;
  setAdjustQty: (val: string) => void;
  adjustNote: string;
  setAdjustNote: (val: string) => void;
  onAdjust: () => void;
}

export const InventoryAdjustDialog = ({
  adjustDialog,
  onClose,
  adjustType,
  setAdjustType,
  adjustQty,
  setAdjustQty,
  adjustNote,
  setAdjustNote,
  onAdjust,
}: InventoryAdjustDialogProps) => {
  return (
    <Dialog open={!!adjustDialog} onOpenChange={onClose}>
      <DialogContent className="max-w-xs" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-sm">تعديل الكمية</DialogTitle>
        </DialogHeader>
        {adjustDialog && (
          <div className="space-y-3">
            <div className="p-2 rounded-lg bg-muted/50 text-center">
              <p className="text-xs font-bold text-foreground">{adjustDialog.name}</p>
              <p className="text-[10px] text-muted-foreground">
                المخزون الحالي: {adjustDialog.currentStock}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <Button
                variant={adjustType === "إضافة" ? "default" : "outline"}
                className="gap-1 h-10 flex-col"
                onClick={() => setAdjustType("إضافة")}
              >
                <PackagePlus className="h-4 w-4 text-primary" />
                <span className="text-[9px]">إضافة</span>
              </Button>
              <Button
                variant={adjustType === "خصم" ? "default" : "outline"}
                className="gap-1 h-10 flex-col"
                onClick={() => setAdjustType("خصم")}
              >
                <PackageMinus className="h-4 w-4 text-destructive" />
                <span className="text-[9px]">خصم</span>
              </Button>
            </div>
            <div className="space-y-1">
              <Label className="text-[11px]">الكمية</Label>
              <Input
                type="number"
                placeholder="0"
                min="1"
                className="h-8 text-xs"
                value={adjustQty}
                onChange={(e) => setAdjustQty(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-[11px]">ملاحظة</Label>
              <Input
                placeholder="سبب التعديل..."
                className="h-8 text-xs"
                value={adjustNote}
                onChange={(e) => setAdjustNote(e.target.value)}
              />
            </div>
            <Button className="w-full h-8 text-xs" onClick={onAdjust}>
              تأكيد التعديل
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default InventoryAdjustDialog;
