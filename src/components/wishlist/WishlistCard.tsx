import { Star, ShoppingCart, Trash2 } from "lucide-react";

interface WishlistCardProps {
  item: any;
  onNavigate: (path: string) => void;
  onRemove: (wishlistId: string) => void;
  onAddToCart: (item: any) => void;
}

export const WishlistCard = ({
  item,
  onNavigate,
  onRemove,
  onAddToCart,
}: WishlistCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-4 shadow-sm hover:border-primary/50 transition-all flex flex-col justify-between">
      <div>
        <div
          onClick={() => onNavigate(`/product/${item.id}`)}
          className="w-full aspect-square bg-secondary rounded-lg flex items-center justify-center mb-3 cursor-pointer overflow-hidden relative"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-3/4 h-3/4 object-contain transition-transform hover:scale-105"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove(item.wishlistId);
            }}
            className="absolute top-2 left-2 w-8 h-8 rounded-full bg-card/90 border border-border flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors"
            title="حذف من المفضلة"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <h3
          className="text-sm font-bold truncate cursor-pointer text-foreground hover:text-primary mb-1"
          onClick={() => onNavigate(`/product/${item.id}`)}
        >
          {item.name}
        </h3>
        <p className="text-xs text-muted-foreground mb-2">
          {item.brand} | SKU: {item.sku}
        </p>
        {item.rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-3.5 h-3.5 fill-warning text-warning" />
            <span className="text-xs font-semibold">{item.rating}</span>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-border/60 flex items-center justify-between">
        <span className="text-base font-black text-foreground">
          SAR {Number(item.price).toFixed(2)}
        </span>
        <button
          onClick={() => onAddToCart(item)}
          className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-primary/90 flex items-center gap-1.5 active:scale-95 transition-all"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>أضف للسلة</span>
        </button>
      </div>
    </div>
  );
};

export default WishlistCard;
