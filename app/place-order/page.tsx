"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Alert, Box, Button, CircularProgress, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useCartStore } from "@/store/useCartStore";
import { useCheckoutStore } from "@/store/useCheckoutStore";
import { useHasMounted } from "@/hooks/useHasMounted";
import { Order } from "@/types/general-types";
import { PAYMENT_METHODS, getCartTotals } from "@/lib/pricing";
import CheckoutLayout, { Card, EmptyState } from "@/components/checkout/CheckoutLayout";
import CheckoutSummary from "@/components/checkout/CheckoutSummary";
import { colors } from "@/theme/theme";
import OrderConfirmation from "./OrderConfirmation";

// Card with a heading and an "Edit" link back to the checkout form
function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
        <Typography sx={{ fontSize: "1.25rem", fontWeight: 600 }}>{title}</Typography>
        <Button component={Link} href="/checkout" sx={{ color: colors.accent, px: 1.5 }}>
          Edit
        </Button>
      </Box>
      {children}
    </Card>
  );
}

function PlaceOrder() {
  const hasMounted = useHasMounted();
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const shipping = useCheckoutStore((state) => state.shipping);
  const paymentMethod = useCheckoutStore((state) => state.paymentMethod);
  const addOrder = useCheckoutStore((state) => state.addOrder);

  const [placing, setPlacing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Card: ask our server to create a Stripe Checkout Session, then go to Stripe's page.
  // The cart is cleared later on /order-success, once the payment is confirmed.
  const payWithStripe = async () => {
    if (!shipping) return;
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(({ id, quantity }) => ({ id, quantity })), // ids only, never prices
          email: shipping.email,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Could not start the payment.");
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start the payment.");
      setPlacing(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!shipping) return;
    setError(null);
    setPlacing(true);

    if (paymentMethod === "card") return payWithStripe();

    // Pretend we're talking to a server
    await new Promise((resolve) => setTimeout(resolve, 800));

    const order: Order = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      items: cart,
      shipping,
      paymentMethod,
      ...getCartTotals(cart),
    };
    addOrder(order);
    clearCart();
    setPlacedOrder(order);
    setPlacing(false);
    window.scrollTo({ top: 0 });
  };

  if (!hasMounted) return null;

  if (placedOrder) return <OrderConfirmation order={placedOrder} />;

  let content: React.ReactNode;
  if (cart.length === 0) {
    content = <EmptyState message="Your cart is empty." href="/" action="Continue shopping" />;
  } else if (!shipping) {
    content = <EmptyState message="Add your shipping details first." href="/checkout" action="Go to checkout" />;
  } else {
    content = (
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "flex-start" },
          gap: 3,
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
          <ReviewSection title="Contact">
            <Typography>{shipping.fullName}</Typography>
            <Typography sx={{ color: colors.muted }}>{shipping.email}</Typography>
            <Typography sx={{ color: colors.muted }}>{shipping.phone}</Typography>
          </ReviewSection>

          <ReviewSection title="Ship to">
            <Typography>{shipping.address}</Typography>
            <Typography sx={{ color: colors.muted }}>
              {shipping.city}, {shipping.postalCode}
            </Typography>
            <Typography sx={{ color: colors.muted }}>{shipping.country}</Typography>
          </ReviewSection>

          <ReviewSection title="Payment">
            <Typography>{PAYMENT_METHODS[paymentMethod].label}</Typography>
            <Typography sx={{ color: colors.muted }}>{PAYMENT_METHODS[paymentMethod].description}</Typography>
          </ReviewSection>
        </Box>

        <CheckoutSummary items={cart}>
          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={handlePlaceOrder}
            disabled={placing}
            startIcon={placing ? <CircularProgress size={18} color="inherit" /> : <LockOutlinedIcon />}
            sx={{ mt: 3, py: 1.5 }}
          >
            {placing
              ? paymentMethod === "card" ? "Redirecting to Stripe…" : "Placing order…"
              : paymentMethod === "card" ? "Pay with card" : "Place order"}
          </Button>
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
          <Typography sx={{ mt: 1.5, fontSize: "0.85rem", color: colors.muted, textAlign: "center" }}>
            By placing your order you agree to our terms.
          </Typography>
        </CheckoutSummary>
      </Box>
    );
  }

  return (
    <CheckoutLayout title="Review & place order" step={2} backHref="/checkout" backLabel="Back to checkout">
      {content}
    </CheckoutLayout>
  );
}

export default PlaceOrder;
