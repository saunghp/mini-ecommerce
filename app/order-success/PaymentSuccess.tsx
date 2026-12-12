"use client";

import Link from "next/link";
import { Box, Button, Container, Divider, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import { formatPrice } from "@/lib/pricing";
import { Card, EmptyState } from "@/components/checkout/CheckoutLayout";
import { useCartStore } from "@/store/useCartStore";
import { colors } from "@/theme/theme";
import { useEffect } from "react";

export interface PaidOrder {
  email: string | null;
  items: { id: string; name: string; quantity: number; total: number }[];
  shippingFee: number;
  total: number;
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.25 }}>
      <Typography sx={{ color: bold ? colors.ink : colors.muted, fontWeight: bold ? 600 : 400 }}>{label}</Typography>
      <Typography sx={{ fontWeight: bold ? 700 : 400 }}>{value}</Typography>
    </Box>
  );
}

// Shown when the user comes back from Stripe without paying
export function PaymentNotCompleted() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 8 } }}>
      <EmptyState message="Your payment was not completed." href="/place-order" action="Try again" />
    </Container>
  );
}

// Shown after the server confirmed with Stripe that the order is paid
export default function PaymentSuccess({ order }: { order: PaidOrder }) {
  const clearCart = useCartStore((state) => state.clearCart);

  // The cart lives in localStorage (browser only), so clear it here
  useEffect(() => clearCart(), [clearCart]);

  return (
    <Container maxWidth="sm" sx={{ py: { xs: 4, md: 8 } }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Box
          sx={{
            width: 72,
            height: 72,
            mx: "auto",
            mb: 2.5,
            borderRadius: "50%",
            bgcolor: colors.accent,
            color: "#fff",
            display: "grid",
            placeItems: "center",
          }}
        >
          <CheckIcon sx={{ fontSize: 36 }} />
        </Box>
        <Typography component="h1" sx={{ fontSize: { xs: "2rem", md: "2.75rem" }, fontWeight: 700, letterSpacing: "-0.03em" }}>
          Payment received!
        </Typography>
        <Typography sx={{ color: colors.muted, mt: 1 }}>
          Your order is confirmed.
          {order.email && <> We&apos;ll send updates to {order.email}.</>}
        </Typography>
      </Box>

      <Card>
        {order.items.map((item) => (
          <Row key={item.id} label={`${item.name} × ${item.quantity}`} value={formatPrice(item.total)} />
        ))}
        <Divider sx={{ my: 2 }} />
        <Row label="Shipping" value={order.shippingFee === 0 ? "Free" : formatPrice(order.shippingFee)} />
        <Row label="Total paid" value={formatPrice(order.total)} bold />
        <Divider sx={{ my: 2 }} />
        <Typography sx={{ fontWeight: 600, mb: 0.5 }}>Payment</Typography>
        <Typography sx={{ color: colors.muted }}>Card via Stripe</Typography>
      </Card>

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button component={Link} href="/" variant="contained" size="large" sx={{ px: 4, py: 1.25 }}>
          Continue shopping
        </Button>
      </Box>
    </Container>
  );
}
