import { Order, PaymentMethod, ShippingInfo } from "@/types/general-types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CheckoutState {
  shipping: ShippingInfo | null;
  paymentMethod: PaymentMethod;
  orders: Order[];
  saveCheckout: (shipping: ShippingInfo, paymentMethod: PaymentMethod) => void;
  addOrder: (order: Order) => void;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      shipping: null,
      paymentMethod: "cod",
      orders: [],
      saveCheckout: (shipping, paymentMethod) => set({ shipping, paymentMethod }),
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
    }),
    {
      name: "checkout",
      // v1: "Bank transfer" was removed. Anyone who had it saved falls back to cash on delivery.
      version: 1,
      migrate: (persisted) => {
        const state = persisted as Partial<CheckoutState>;
        if (state.paymentMethod !== "cod" && state.paymentMethod !== "card") {
          state.paymentMethod = "cod";
        }
        return state as CheckoutState;
      },
    },
  ),
);
