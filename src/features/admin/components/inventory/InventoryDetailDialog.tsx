import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Package } from "lucide-react";

interface InventoryDetailDialogProps {
  selectedItem: any | null;
  onClose: () => void;
}

export const InventoryDetailDialog = ({
  selectedItem,
  onClose,
}: InventoryDetailDialogProps) => {
  return (
    <Dialog open={!!selectedItem} onOpenChange={onClose}>
      <DialogContent className="max-w-sm max-h-[85vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-sm">تفاصيل المخزون</DialogTitle>
        </DialogHeader>
        {selectedItem && (
          <div className="space-y-3">
            <div className="text-center p-3 rounded-lg bg-muted/50">
              <Package className="h-6 w-6 text-primary mx-auto mb-1" />
              <p className="text-xs font-bold text-foreground">{selectedItem.name}</p>
              <p className="text-[10px] text-muted-foreground font-mono">
                {selectedItem.sku}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { l: "الحالي", v: selectedItem.currentStock },
                { l: "الأدنى", v: selectedItem.minStock },
                { l: "الأقصى", v: selectedItem.maxStock },
              ].map((d) => (
                <div key={d.l} className="p-2 rounded-lg bg-muted/50 text-center">
                  <p className="text-[9px] text-muted-foreground">{d.l}</p>
                  <p className="text-xs font-bold text-foreground">{d.v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default InventoryDetailDialog;
