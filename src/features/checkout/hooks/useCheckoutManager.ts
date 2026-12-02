import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useDeliveryZones } from "@/hooks/useSupabaseQuery";
import { toast } from "sonner";
import { useCheckoutAddresses, CheckoutAddress } from "./useCheckoutAddresses";
import { mapZones, computeCheckoutTotals } from "./checkoutTotals";
import { submitOrder } from "./submitOrder";

export type { CheckoutAddress };

export const useCheckoutManager = () => {
  const navigate = useNavigate();
  const { items, subtotal, coupon, discount, discountAmount, clearCart } = useCart();
  const { format, currency, setCurrencyCode } = useCurrency();
  const { user, addresses, selectedAddress, setSelectedAddress, selectedAddr } =
    useCheckoutAddresses();
  const { data: dbZones } = useDeliveryZones();

  const [selectedPayment, setSelectedPayment] = useState("cod");
  const [selectedExchange, setSelectedExchange] = useState<string | null>(null);
  const [transferType, setTransferType] = useState<"name" | "account">("name");
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const zones = mapZones(dbZones);
  const { zone, deliveryFee, afterDiscount, vat, total } = computeCheckoutTotals(
    zones,
    selectedAddr?.city,
    subtotal,
    discountAmount
  );
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    toast.success(`تم نسخ ${label}`);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setReceiptFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setReceiptImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleNext = async () => {
    if (step === 1 && selectedPayment === "transfer" && !selectedExchange) {
      toast.error("يرجى اختيار الصرافة");
      return;
    }
    if (step < 2) {
      setStep(step + 1);
      return;
    }

    setSubmitting(true);
    try {
      const { orderData, payMethod } = await submitOrder({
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
        userId: user?.id,
      });

      clearCart();
      navigate("/order-confirmation", {
        state: {
          orderNumber: orderData.order_number,
          orderId: orderData.order_id,
          total: orderData.total,
          paymentMethod: payMethod,
          estimatedDays: zone?.estimatedDays || "2-4 أيام عمل",
          address: selectedAddr
            ? {
                city: selectedAddr.city,
                detail: selectedAddr.detail,
                name: selectedAddr.name,
                phone: selectedAddr.phone,
              }
            : null,
        },
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "حدث خطأ غير متوقع أثناء إتمام الطلب";
      toast.error(message);
      console.error("Order submission failed", err);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    navigate,
    items,
    subtotal,
    coupon,
    discount,
    discountAmount,
    afterDiscount,
    vat,
    total,
    totalItems,
    deliveryFee,
    zone,
    format,
    currency,
    setCurrencyCode,
    user,
    addresses,
    selectedAddress,
    setSelectedAddress,
    selectedAddr,
    selectedPayment,
    setSelectedPayment,
    selectedExchange,
    setSelectedExchange,
    transferType,
    setTransferType,
    senderName,
    setSenderName,
    senderPhone,
    setSenderPhone,
    receiptImage,
    notes,
    setNotes,
    step,
    setStep,
    copied,
    submitting,
    copyToClipboard,
    handleReceiptUpload,
    handleNext,
  };
};
