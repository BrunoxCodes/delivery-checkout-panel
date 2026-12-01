export type DeliveryMethod = "standard" | "express" | "same-day";

export interface CheckoutProps {
  orderAmount: number;
  deliveryMethod: DeliveryMethod;
  onDeliveryChange: (method: DeliveryMethod) => void;
}

export const DELIVERY_FEES: Record<DeliveryMethod, number> = {
  standard: 1000,
  express: 2500,
  "same-day": 4000,
};

export const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  standard: "Standard",
  express: "Express",
  "same-day": "Same-day",
};

export const DELIVERY_METHODS: DeliveryMethod[] = ["standard", "express", "same-day"];

// Type guard: narrows a plain string to DeliveryMethod.
export function isDeliveryMethod(value: string): value is DeliveryMethod {
  return Object.hasOwn(DELIVERY_FEES, value);
}