import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem } from "@/contexts/CartContext";

interface CartItemCardProps {
  item: CartItem;
  index: number;
  updateQty: (productId: string, qty: number) => void;
  removeItem: (productId: string) => void;
}

export const CartItemCard: React.FC<CartItemCardProps> = ({
  item,
  index,
  updateQty,
  removeItem,
}) => (
  <div
    className={`bg-card border border-border rounded-xl p-4 flex gap-4 shadow-sm animate-fade-in-up stagger-${Math.min(
      index + 1,
      5
    )}`}
  >
    <div className="w-24 h-24 bg-secondary rounded-lg flex items-center justify-center shrink-0">
      <img
        src={item.product.image}
        alt={item.product.name}
        className="w-16 h-16 object-contain"
      />
    </div>
    <div className="flex-1 min-w-0 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm md:text-base font-bold text-foreground truncate">
            {item.product.name}
          </h3>
          <button
            onClick={() => removeItem(item.product.id)}
            className="text-muted-foreground hover:text-destructive transition-colors p-1"
            title="حذف من السلة"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          OEM: {item.product.oem} | سعر الوحدة: SAR {item.product.price.toFixed(2)}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border/60 mt-2">
        <span className="text-base font-black text-foreground">
          SAR {(item.product.price * item.qty).toFixed(2)}
        </span>
        <div className="flex items-center border border-border rounded-lg overflow-hidden bg-muted/30">
          <button
            onClick={() => updateQty(item.product.id, item.qty - 1)}
            className="w-8 h-8 flex items-center justify-center hover:bg-muted active:bg-muted/80"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-8 text-center text-xs font-bold text-foreground">
            {item.qty}
          </span>
          <button
            onClick={() => updateQty(item.product.id, item.qty + 1)}
            className="w-8 h-8 flex items-center justify-center hover:bg-muted active:bg-muted/80"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  </div>
);
