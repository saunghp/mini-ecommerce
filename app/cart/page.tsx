"use client";

import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import Container from "@mui/material/Container";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useCartStore } from "@/store/useCartStore";
import { useHasMounted } from "@/hooks/useHasMounted";
import { colors } from "@/theme/theme";
import CartTable from "./CartTable";
import OrderSummary from "./OrderSummary";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const hasMounted = useHasMounted();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      {/* Back link */}
      <Button
        component={Link}
        href="/"
        startIcon={<ChevronLeftIcon />}
        sx={{ color: colors.muted, fontWeight: 400, px: 1, ml: -1, "&:hover": { color: colors.ink, bgcolor: "transparent" } }}
      >
        Continue shopping
      </Button>

      {/* Title */}
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5, mt: 2, mb: { xs: 3, md: 4 } }}>
        <Typography
          component="h1"
          sx={{ fontSize: { xs: "2.25rem", md: "3.25rem" }, fontWeight: 700, letterSpacing: "-0.03em" }}
        >
          Your cart
        </Typography>
        {hasMounted && cart.length > 0 && (
          <Typography sx={{ color: colors.muted, fontSize: "1.1rem" }}>
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </Typography>
        )}
      </Box>

      {!hasMounted ? null : cart.length === 0 ? (
        /* Empty state */
        <Box
          sx={{
            textAlign: "center",
            py: { xs: 8, md: 10 },
            bgcolor: colors.paper,
            border: `1px solid ${colors.border}`,
            borderRadius: "20px",
          }}
        >
          <Box
            sx={{
              width: 72,
              height: 72,
              mx: "auto",
              mb: 2.5,
              borderRadius: "50%",
              bgcolor: colors.imageBg,
              display: "grid",
              placeItems: "center",
            }}
          >
            <ShoppingBagOutlinedIcon sx={{ fontSize: 30 }} />
          </Box>
          <Typography sx={{ fontSize: "1.25rem", fontWeight: 500, mb: 3 }}>
            Your cart is empty.
          </Typography>
          <Button component={Link} href="/" variant="contained" size="large" sx={{ px: 4, py: 1.25 }}>
            Continue shopping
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
