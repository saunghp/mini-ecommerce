"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Box, Button, Divider, Drawer, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteCartItemButton from "@/components/DeleteCartItemButton";
import { useCartStore } from "@/store/useCartStore";
import QuantityButton from "@/app/cart/QuantityButton";

export default function CartDrawer() {
  const cart = useCartStore((state) => state.cart);
  const isCartOpen = useCartStore((state) => state.isCartOpen);
  const closeCart = useCartStore((state) => state.closeCart);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={closeCart}
      sx={{ "& .MuiDrawer-paper": { width: { xs: "100%", sm: 380 } } }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Header */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2 }}>
          <Typography variant="h6">Your Cart ({cart.length})</Typography>
          <IconButton onClick={closeCart} aria-label="close cart">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />

        {/* Items */}
        <Box sx={{ flex: 1, overflowY: "auto", p: 2 }}>
          {cart.length === 0 ? (
            <Typography color="text.secondary" align="center" sx={{ mt: 4 }}>
              Your cart is empty
            </Typography>
          ) : (
            cart.map((item) => (
              <Box key={item.id} sx={{ display: "flex", gap: 2, alignItems: "center", mb: 3 }}>
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  width={64}
                  height={64}
                  style={{ objectFit: "cover", borderRadius: 8 }}
                />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography noWrap>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    ${item.price}
                  </Typography>
                  <QuantityButton id={item.id} quantity={item.quantity} />
                </Box>
                <DeleteCartItemButton id={item.id} title={item.title} />
              </Box>
            ))
          )}
        </Box>

        {/* Footer */}
        <Divider />
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography sx={{ fontWeight: 600 }}>Subtotal</Typography>
            <Typography sx={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</Typography>
          </Box>
          <Button
            component={Link}
            href="/cart"
            variant="contained"
            fullWidth
            onClick={closeCart}
            disabled={cart.length === 0}
          >
            View Cart
          </Button>
          <Button variant="outlined" fullWidth sx={{ mt: 1 }} onClick={closeCart}>
            Continue Shopping
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
