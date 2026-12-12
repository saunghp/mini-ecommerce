import React from "react";
import Image from "next/image";
import { Box, Divider, Typography } from "@mui/material";
import { CartItem } from "@/types/general-types";
import { FREE_SHIPPING_THRESHOLD, formatPrice, getCartTotals } from "@/lib/pricing";
import { colors } from "@/theme/theme";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.5 }}>
      <Typography sx={{ color: colors.muted }}>{label}</Typography>
      <Typography>{value}</Typography>
    </Box>
  );
}

// Right-hand card on the checkout pages: item list, totals, and an action (children).
export default function CheckoutSummary({ items, children }: { items: CartItem[]; children?: React.ReactNode }) {
  const { subtotal, shippingFee, total } = getCartTotals(items);

  return (
    <Box
      sx={{
        width: { xs: "100%", md: 380 },
        flexShrink: 0,
        position: { md: "sticky" },
        top: 100,
        p: { xs: 3, md: 3.5 },
        bgcolor: colors.paper,
        border: `1px solid ${colors.border}`,
        borderRadius: "20px",
      }}
    >
      <Typography sx={{ fontSize: "1.4rem", fontWeight: 600, mb: 2.5 }}>Order summary</Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
        {items.map((item) => (
          <Box key={item.id} sx={{ display: "grid", gridTemplateColumns: "56px 1fr auto", columnGap: 1.5, alignItems: "center" }}>
            <Box sx={{ position: "relative", width: 56, height: 56, bgcolor: colors.imageBg, borderRadius: "10px" }}>
              <Image src={item.thumbnail} alt={item.title} fill sizes="56px" style={{ objectFit: "contain", padding: "10%" }} />
              <Box
                sx={{
                  position: "absolute",
                  top: -6,
                  right: -6,
                  minWidth: 20,
                  height: 20,
                  px: 0.5,
                  borderRadius: 999,
                  bgcolor: colors.ink,
                  color: "#fff",
                  fontSize: "0.75rem",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                {item.quantity}
              </Box>
            </Box>
            <Typography noWrap sx={{ minWidth: 0 }}>{item.title}</Typography>
            <Typography sx={{ fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</Typography>
          </Box>
        ))}
      </Box>

      <Row label="Subtotal" value={formatPrice(subtotal)} />
      <Row label="Shipping" value={shippingFee === 0 ? "Free" : formatPrice(shippingFee)} />
      {shippingFee > 0 && (
        <Typography sx={{ fontSize: "0.85rem", color: colors.muted, mt: -0.5 }}>
          Free shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}
        </Typography>
      )}

      <Divider sx={{ my: 2.5 }} />

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <Typography sx={{ fontSize: "1.15rem", fontWeight: 600 }}>Total</Typography>
        <Typography sx={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.02em" }}>{formatPrice(total)}</Typography>
      </Box>

      {children}
    </Box>
  );
}
