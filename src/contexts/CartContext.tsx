import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";
import { Product } from "@/data/products";
import {
  MAX_QTY_PER_ITEM,
  CartItem,
  CartContextType,
  safeParse,
} from "./cart/cartTypes";
import { useCartCoupon } from "./cart/useCartCoupon";

export type { CartItem };

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => safeParse<CartItem[]>(localStorage.getItem("cart_items"), []));

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem("cart_items", JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [items]);

  const addItem = useCallback((product: Product, qty = 1): boolean => {
    if (qty < 1) return false;

    let success = true;
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        const newQty = Math.min(existing.qty + qty, MAX_QTY_PER_ITEM);
        if (newQty === existing.qty) success = false;
        return prev.map((i) => (i.product.id === product.id ? { ...i, qty: newQty } : i));
      }
      const clampedQty = Math.min(qty, MAX_QTY_PER_ITEM);
      return [...prev, { product, qty: clampedQty }];
    });
    return success;
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQty = useCallback((productId: string, qty: number): boolean => {
    if (qty < 1) {
      removeItem(productId);
      return true;
    }
    let success = true;
    setItems((prev) => {
      const clamped = Math.min(qty, MAX_QTY_PER_ITEM);
      if (clamped !== qty) success = false;
      return prev.map((i) => (i.product.id === productId ? { ...i, qty: clamped } : i));
    });
    return success;
  }, [removeItem]);

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  const { applied, setApplied, couponError, setCouponError, applyCoupon, removeCoupon } =
    useCartCoupon(subtotal);

  const clearCart = useCallback(() => {
    setItems([]);
    setApplied(null);
    setCouponError(null);
    try {
      localStorage.removeItem("cart_items");
      localStorage.removeItem("cart_coupon");
    } catch {
      /* ignore */
    }
  }, [setApplied, setCouponError]);

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);

  const discountAmount = applied
    ? applied.discountType === "percentage"
      ? Math.min(subtotal * (applied.discountValue / 100), subtotal)
      : Math.min(applied.discountValue, subtotal)
    : 0;

  const discount = applied?.discountType === "percentage" ? applied.discountValue : 0;

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        totalItems,
        subtotal,
        coupon: applied?.code ?? null,
        discount,
        discountAmount,
        applyCoupon,
        removeCoupon,
        couponError,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
