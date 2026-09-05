import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, XCircle } from "lucide-react";

const statusConfig: Record<string, { icon: any; color: string }> = {
  "جديد": { icon: CheckCircle, color: "bg-warning/10 text-warning" },
  "مقبول": { icon: CheckCircle, color: "bg-primary/10 text-primary" },
  "مرفوض": { icon: XCircle, color: "bg-destructive/10 text-destructive" },
};

interface ReturnActionDialogProps {
  selected: any | null;
  adminNote: string;
  setAdminNote: (val: string) => void;
  processing: boolean;
  onClose: () => void;
  onAction: (ret: any, action: "مقبول" | "مرفوض") => void;
}

export const ReturnActionDialog = ({
  selected,
  adminNote,
  setAdminNote,
  processing,
  onClose,
  onAction,
}: ReturnActionDialogProps) => {
  return (
    <Dialog open={!!selected} onOpenChange={() => !processing && onClose()}>
      <DialogContent className="max-w-sm" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-sm">طلب إرجاع {selected?.id}</DialogTitle>
        </DialogHeader>
        {selected && (
          <div className="space-y-3">
            <div className="p-2 rounded-lg bg-muted/50">
              <p className="text-[9px] text-muted-foreground">المنتج</p>
              <p className="text-xs font-medium text-foreground">{selected.product}</p>
            </div>
            <div className="p-2 rounded-lg bg-muted/50">
              <p className="text-[9px] text-muted-foreground">السبب</p>
              <p className="text-xs text-foreground">{selected.reason}</p>
            </div>
            {selected.status === "جديد" ? (
              <>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-foreground">ملاحظات</p>
                  <Textarea
                    placeholder="أضف ملاحظة..."
                    className="text-xs"
                    rows={2}
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    disabled={processing}
                  />
                </div>
                <div className="flex gap-1.5">
                  <Button
                    size="sm"
                    className="flex-1 gap-1 h-7 text-[10px]"
                    onClick={() => onAction(selected, "مقبول")}
                    disabled={processing}
                  >
                    <CheckCircle className="h-3.5 w-3.5" />
                    {processing ? "جاري المعالجة..." : "قبول"}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    className="flex-1 gap-1 h-7 text-[10px]"
                    onClick={() => onAction(selected, "مرفوض")}
                    disabled={processing}
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    رفض
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center p-2 rounded-lg bg-muted/50">
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    (statusConfig[selected.status] || statusConfig["جديد"]).color
                  }`}
                >
                  {selected.status}
                </span>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ReturnActionDialog;
