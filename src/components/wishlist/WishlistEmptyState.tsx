import { Heart } from "lucide-react";

interface WishlistEmptyStateProps {
  onBrowse: () => void;
}

export const WishlistEmptyState = ({ onBrowse }: WishlistEmptyStateProps) => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 px-6 text-center bg-card border border-border rounded-2xl"
      dir="rtl"
    >
      <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-4">
        <Heart className="w-7 h-7 text-destructive" />
      </div>
      <h2 className="text-lg font-bold mb-1 text-foreground">قائمة المفضلة فارغة</h2>
      <p className="text-sm text-muted-foreground mb-4">
        أضف المنتجات التي تعجبك للرجوع إليها لاحقاً
      </p>
      <button
        onClick={onBrowse}
        className="bg-primary text-primary-foreground font-bold text-sm px-6 py-3 rounded-xl active:scale-[0.97] transition-transform"
      >
        تصفح المنتجات
      </button>
    </div>
  );
};

export default WishlistEmptyState;
