"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Button, Drawer, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import DeleteCartItemButton from "@/components/DeleteCartItemButton";
import { useCartStore } from "@/store/useCartStore";
import QuantityButton from "@/app/cart/QuantityButton";
import { colors } from "@/theme/theme";

export default function CartDrawer() {
  const cart = useCartStore((state) => state.cart);
  const isCartOpen = useCartStore((state) => state.isCartOpen);
  const closeCart = useCartStore((state) => state.closeCart);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={closeCart}
      sx={{ "& .MuiDrawer-paper": { width: { xs: "100%", sm: 440 }, bgcolor: colors.paper } }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            px: 3,
            py: 2.5,
            borderBottom: `1px solid ${colors.border}`,
          }}
        >
          <Typography sx={{ fontSize: "1.6rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Your cart
          </Typography>
          <Box
            sx={{ px: 1.25, py: 0.25, borderRadius: 999, bgcolor: colors.imageBg, fontSize: "0.9rem" }}
          >
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </Box>
          <IconButton onClick={closeCart} aria-label="close cart" sx={{ ml: "auto", color: colors.ink }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Items */}
        <Box sx={{ flex: 1, overflowY: "auto" }}>
          {cart.length === 0 ? (
            <Box sx={{ textAlign: "center", mt: 10, px: 3 }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  mx: "auto",
                  mb: 2,
                  borderRadius: "50%",
                  bgcolor: colors.imageBg,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <ShoppingBagOutlinedIcon />
              </Box>
              <Typography sx={{ fontSize: "1.1rem" }}>Your cart is empty.</Typography>
            </Box>
          ) : (
            cart.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "84px 1fr auto",
                  columnGap: 2,
                  px: 3,
                  py: 2.5,
                  borderBottom: `1px solid ${colors.border}`,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: 84,
                    height: 84,
                    bgcolor: colors.imageBg,
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  <Image src={item.thumbnail} alt={item.title} fill sizes="84px" style={{ objectFit: "contain", padding: "12%" }} />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography noWrap sx={{ fontSize: "1.05rem" }}>{item.title}</Typography>
                  <Typography sx={{ color: colors.muted, mb: 1.5 }}>${item.price} each</Typography>
                  <QuantityButton id={item.id} quantity={item.quantity} />
                </Box>

                {/* Trash at the top, line total at the bottom */}
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between" }}>
                  <DeleteCartItemButton id={item.id} title={item.title} size="small" />
                  <Typography sx={{ fontWeight: 700, fontSize: "1.1rem", pb: 1 }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              </Box>
            ))
          )}
        </Box>

        {/* Footer */}
        <Box sx={{ p: 3, bgcolor: colors.background, borderTop: `1px solid ${colors.border}` }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", mb: 2.5 }}>
            <Typography sx={{ fontSize: "1.1rem" }}>Subtotal</Typography>
            <Typography sx={{ fontSize: "1.6rem", fontWeight: 700 }}>${subtotal.toFixed(2)}</Typography>
          </Box>
          <Button
            component={Link}
            href="/cart"
            variant="contained"
            size="large"
            fullWidth
            onClick={closeCart}
            disabled={cart.length === 0}
            sx={{ py: 1.4 }}
          >
            View cart
          </Button>
          <Button variant="outlined" size="large" fullWidth sx={{ mt: 1.5, py: 1.4 }} onClick={closeCart}>
            Continue shopping
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
