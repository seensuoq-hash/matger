export interface CheckoutZone {
  city: string;
  fee: number;
  freeAbove: number;
  estimatedDays: string;
}

export const mapZones = (dbZones: any[] | undefined): CheckoutZone[] =>
  (dbZones || []).map((z: any) => ({
    city: z.city,
    fee: Number(z.fee),
    freeAbove: Number(z.free_above || 0),
    estimatedDays: z.estimated_days,
  }));

export const computeCheckoutTotals = (
  zones: CheckoutZone[],
  city: string | undefined,
  subtotal: number,
  discountAmount: number
) => {
  const zone = zones.find((z) => z.city === city);
  const deliveryFee = zone ? (subtotal >= zone.freeAbove ? 0 : zone.fee) : 25;
  const afterDiscount = subtotal - discountAmount;
  const vat = afterDiscount * 0.15;
  const total = afterDiscount + deliveryFee + vat;
  return { zone, deliveryFee, afterDiscount, vat, total };
};
