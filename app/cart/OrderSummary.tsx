import React from "react";
import Link from "next/link";
import { Box, Typography, Divider, Button } from "@mui/material";
import { useCartStore } from "@/store/useCartStore";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
      <Typography color="text.secondary">{label}</Typography>
      <Typography sx={{ fontWeight: 500 }}>{value}</Typography>
    </Box>
  );
}

function OrderSummary() {
  const cart = useCartStore((state) => state.cart);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <Box
      sx={{
        width: { xs: "100%", md: 320 },
        flexShrink: 0,
        position: { md: "sticky" },
        top: 24,
        p: 3,
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
        Order Summary
      </Typography>

      <Row label={`Items (${itemCount})`} value={`$${subtotal.toFixed(2)}`} />
      <Row label="Shipping" value="Free" />

      <Divider sx={{ my: 2 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Total
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          ${subtotal.toFixed(2)}
        </Typography>
      </Box>

      <Button
        variant="contained"
        size="large"
        fullWidth
        disableElevation
        sx={{ mt: 3, py: 1.25 }}
      >
        Checkout
      </Button>
      <Button
        component={Link}
        href="/"
        variant="outlined"
        size="large"
        fullWidth
        sx={{ mt: 1.5, py: 1.25 }}
      >
        Continue Shopping
      </Button>
    </Box>
  );
}

export default OrderSummary;
