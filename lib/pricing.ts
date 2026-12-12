import { CartItem, PaymentMethod } from "@/types/general-types";

// Orders at or above this amount ship for free
export const FREE_SHIPPING_THRESHOLD = 50;
export const SHIPPING_FEE = 5;

export const PAYMENT_METHODS: Record<PaymentMethod, { label: string; description: string }> = {
  cod: { label: "Cash on delivery", description: "Pay with cash when your order arrives." },
  bank: { label: "Bank transfer", description: "We'll email you our bank details after you place the order." },
};

export function getCartTotals(cart: CartItem[]) {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { itemCount, subtotal, shippingFee, total: subtotal + shippingFee };
}

export const formatPrice = (value: number) => `$${value.toFixed(2)}`;
