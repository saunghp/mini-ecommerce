import React from "react";
import Link from "next/link";
import { Box, Typography, Divider, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useCartStore } from "@/store/useCartStore";
import { colors } from "@/theme/theme";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
      <Typography sx={{ color: colors.muted }}>{label}</Typography>
      <Typography>{value}</Typography>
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
        width: { xs: "100%", md: 360 },
        flexShrink: 0,
        position: { md: "sticky" },
        top: 100,
        p: { xs: 3, md: 3.5 },
        bgcolor: colors.paper,
        border: `1px solid ${colors.border}`,
        borderRadius: "20px",
      }}
    >
      <Typography sx={{ fontSize: "1.4rem", fontWeight: 600, mb: 3 }}>
        Order summary
      </Typography>

      <Row label="Items" value={String(itemCount)} />
      <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />

      <Divider sx={{ my: 2.5 }} />

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <Typography sx={{ fontSize: "1.15rem", fontWeight: 600 }}>Total</Typography>
        <Typography sx={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
          ${subtotal.toFixed(2)}
        </Typography>
      </Box>

      <Button
        component={Link}
        href="/checkout"
        variant="contained"
        size="large"
        fullWidth
        endIcon={<ArrowForwardIcon />}
        sx={{ mt: 3, py: 1.5 }}
      >
        Checkout
      </Button>
    </Box>
  );
}

export default OrderSummary;
