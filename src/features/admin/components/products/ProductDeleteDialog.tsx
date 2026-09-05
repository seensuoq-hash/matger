import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Loader2 } from "lucide-react";

interface ProductDeleteDialogProps {
  deleteTarget: any | null;
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ProductDeleteDialog = ({
  deleteTarget,
  deleting,
  onClose,
  onConfirm,
}: ProductDeleteDialogProps) => {
  return (
    <AlertDialog open={!!deleteTarget} onOpenChange={() => !deleting && onClose()}>
      <AlertDialogContent dir="rtl">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-sm">تأكيد الحذف</AlertDialogTitle>
          <AlertDialogDescription className="text-xs">
            هل أنت متأكد من حذف "{deleteTarget?.name}"؟
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-row-reverse gap-2">
          <AlertDialogCancel className="h-8 text-xs" disabled={deleting}>
            إلغاء
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 h-8 text-xs"
            disabled={deleting}
          >
            {deleting ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin mr-1" />
                جاري الحذف...
              </>
            ) : (
              "حذف"
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ProductDeleteDialog;
