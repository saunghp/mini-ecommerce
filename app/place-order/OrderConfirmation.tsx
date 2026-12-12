import Link from "next/link";
import { Box, Button, Container, Divider, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import { Order } from "@/types/general-types";
import { PAYMENT_METHODS, formatPrice } from "@/lib/pricing";
import { Card } from "@/components/checkout/CheckoutLayout";
import { colors } from "@/theme/theme";

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1.25 }}>
      <Typography sx={{ color: bold ? colors.ink : colors.muted, fontWeight: bold ? 600 : 400 }}>{label}</Typography>
      <Typography sx={{ fontWeight: bold ? 700 : 400 }}>{value}</Typography>
    </Box>
  );
}

// Shown after "Place order" succeeds
export default function OrderConfirmation({ order }: { order: Order }) {
  const { shipping } = order;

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
          Thank you, {shipping.fullName.split(" ")[0]}!
        </Typography>
        <Typography sx={{ color: colors.muted, mt: 1 }}>
          Your order <strong style={{ color: colors.ink }}>{order.id}</strong> has been placed. A confirmation was sent to{" "}
          {shipping.email}.
        </Typography>
      </Box>

      <Card>
        {order.items.map((item) => (
          <Row key={item.id} label={`${item.title} × ${item.quantity}`} value={formatPrice(item.price * item.quantity)} />
        ))}
        <Divider sx={{ my: 2 }} />
        <Row label="Subtotal" value={formatPrice(order.subtotal)} />
        <Row label="Shipping" value={order.shippingFee === 0 ? "Free" : formatPrice(order.shippingFee)} />
        <Row label="Total" value={formatPrice(order.total)} bold />
        <Divider sx={{ my: 2 }} />
        <Typography sx={{ fontWeight: 600, mb: 0.5 }}>Shipping to</Typography>
        <Typography sx={{ color: colors.muted }}>
          {shipping.address}, {shipping.city} {shipping.postalCode}, {shipping.country}
        </Typography>
        <Typography sx={{ fontWeight: 600, mt: 2, mb: 0.5 }}>Payment</Typography>
        <Typography sx={{ color: colors.muted }}>{PAYMENT_METHODS[order.paymentMethod].label}</Typography>
      </Card>

      <Box sx={{ textAlign: "center", mt: 4 }}>
        <Button component={Link} href="/" variant="contained" size="large" sx={{ px: 4, py: 1.25 }}>
          Continue shopping
        </Button>
      </Box>
    </Container>
  );
}
