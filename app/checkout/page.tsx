"use client";

import { useCartStore } from "@/store/useCartStore";
import { useHasMounted } from "@/hooks/useHasMounted";
import CheckoutLayout, { EmptyState } from "@/components/checkout/CheckoutLayout";
import CheckoutForm from "./CheckoutForm";

function Checkout() {
  const cart = useCartStore((state) => state.cart);
  const hasMounted = useHasMounted();

  return (
    <CheckoutLayout title="Checkout" step={1} backHref="/cart" backLabel="Back to cart">
      {/* Cart and saved details live in localStorage, so wait for the browser */}
      {!hasMounted ? null : cart.length === 0 ? (
        <EmptyState message="Your cart is empty." href="/" action="Continue shopping" />
      ) : (
        <CheckoutForm />
      )}
    </CheckoutLayout>
  );
}

export default Checkout;
