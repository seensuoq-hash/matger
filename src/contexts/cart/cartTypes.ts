import { Product } from "@/data/products";

export const MAX_QTY_PER_ITEM = 99;

export interface CartItem {
  product: Product;
  qty: number;
}

export interface AppliedCoupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrder?: number;
  description?: string;
}

export interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => boolean;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => boolean;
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
  couponError: string | null;
}

export const safeParse = <T,>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};
