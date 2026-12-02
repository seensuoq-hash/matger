import { supabase } from "@/integrations/supabase/client";
import { uploadToStorage } from "@/lib/storage";
import { yemenExchanges } from "@/data/yemenData";
import { toast } from "sonner";
import { CartItem } from "@/contexts/CartContext";
import { CheckoutAddress } from "./useCheckoutAddresses";

export interface SubmitOrderParams {
  items: CartItem[];
  selectedAddr?: CheckoutAddress;
  selectedPayment: string;
  transferType: "name" | "account";
  selectedExchange: string | null;
  senderName: string;
  senderPhone: string;
  receiptFile: File | null;
  notes: string;
  coupon: string | null;
  userId?: string;
}

export const submitOrder = async ({
  items,
  selectedAddr,
  selectedPayment,
  transferType,
  selectedExchange,
  senderName,
  senderPhone,
  receiptFile,
  notes,
  coupon,
  userId,
}: SubmitOrderParams) => {
  const payMethod =
    selectedPayment === "cod"
      ? "كاش"
      : transferType === "name"
      ? "تحويل صرافة"
      : "حساب صرافة";
  const exchangeName = selectedExchange
    ? yemenExchanges.find((e) => e.id === selectedExchange)?.name
    : null;

  let uploadedReceiptUrl: string | null = null;
  if (receiptFile) {
    toast.info("جارِ رفع إشعار التحويل بأمان...");
    uploadedReceiptUrl = await uploadToStorage("receipts", receiptFile, userId || "orders");
  }

  const { data: orderRes, error: rpcError } = await supabase.rpc("create_order_securely", {
    p_items: items.map((i) => ({ product_id: i.product.id, qty: i.qty })),
    p_customer_name: selectedAddr?.name || "عميل",
    p_phone: selectedAddr?.phone || "",
    p_city: selectedAddr?.city || "صنعاء",
    p_address: selectedAddr?.detail || "",
    p_payment_method: payMethod,
    p_coupon_code: coupon || null,
    p_exchange_name: exchangeName,
    p_sender_name: senderName || null,
    p_sender_phone: senderPhone || null,
    p_receipt_url: uploadedReceiptUrl,
    p_notes: notes || null,
  });

  if (rpcError) throw rpcError;

  return { orderData: orderRes as any, payMethod };
};
