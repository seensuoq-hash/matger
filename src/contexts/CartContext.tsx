import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { Product } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";

export interface CartItem {
  product: Product;
  qty: number;
}

interface AppliedCoupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  coupon: string | null;
  /** Effective percentage for legacy display. Fixed-amount coupons return 0 here; use discountAmount instead. */
  discount: number;
  /** Computed monetary discount applied to subtotal. */
  discountAmount: number;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [applied, setApplied] = useState<AppliedCoupon | null>(null);

  const addItem = useCallback((product: Product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) return prev.map((i) => i.product.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { product, qty }];
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    if (qty < 1) return;
    setItems((prev) => prev.map((i) => (i.product.id === productId ? { ...i, qty } : i)));
  }, []);

  const clearCart = useCallback(() => { setItems([]); setApplied(null); }, []);

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  const applyCoupon = useCallback(async (code: string): Promise<boolean> => {
    const upper = code.toUpperCase().trim();
    if (!upper) return false;
    const { data, error } = await supabase
      .from("coupons")
      .select("*")
      .eq("code", upper)
      .eq("active", true)
      .maybeSingle();
    if (error || !data) return false;
    if (data.expires_at && new Date(data.expires_at) < new Date()) return false;
    if (data.max_uses && data.used_count >= data.max_uses) return false;
    if (data.min_order && subtotal < Number(data.min_order)) return false;
    setApplied({
      code: data.code,
      discountType: (data.discount_type as "percentage" | "fixed") || "percentage",
      discountValue: Number(data.discount_value),
    });
    return true;
  }, [subtotal]);

  const removeCoupon = useCallback(() => setApplied(null), []);

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const discountAmount = applied
    ? applied.discountType === "percentage"
      ? subtotal * (applied.discountValue / 100)
      : Math.min(applied.discountValue, subtotal)
    : 0;
  const discount = applied?.discountType === "percentage" ? applied.discountValue : 0;

  return (
    <CartContext.Provider
      value={{
        items, addItem, removeItem, updateQty, clearCart,
        totalItems, subtotal,
        coupon: applied?.code ?? null,
        discount, discountAmount,
        applyCoupon, removeCoupon,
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
