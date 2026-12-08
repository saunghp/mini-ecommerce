"use client";

import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import Container from "@mui/material/Container";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useCartStore } from "@/store/useCartStore";
import CartTable from "./CartTable";
import OrderSummary from "./OrderSummary";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5, mb: 3 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          Your Cart
        </Typography>
        {cart.length > 0 && (
          <Typography color="text.secondary">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </Typography>
        )}
      </Box>

      {cart.length === 0 ? (
        <Box
          sx={{
            textAlign: "center",
            py: 10,
            border: "1px dashed",
            borderColor: "divider",
            borderRadius: 2,
          }}
        >
          <ShoppingCartOutlinedIcon sx={{ fontSize: 56, color: "text.disabled", mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 1 }}>
            Your cart is empty
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Looks like you haven&apos;t added anything yet.
          </Typography>
          <Button component={Link} href="/" variant="contained" disableElevation>
            Start Shopping
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "stretch", md: "flex-start" },
            gap: 3,
          }}
        >
          <CartTable />
          <OrderSummary />
        </Box>
      )}
    </Container>
  );
}

export default Cart;
