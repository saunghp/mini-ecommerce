"use client";

import Link from "next/link";
import { Box, Button, Container, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { Card } from "@/components/checkout/CheckoutLayout";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/pricing";
import { SITE } from "@/lib/site";
import { colors } from "@/theme/theme";

const values = [
  {
    icon: <AutoAwesomeOutlinedIcon />,
    title: "Carefully picked",
    text: "From beauty to home essentials, every product is chosen for quality and everyday use.",
  },
  {
    icon: <LocalShippingOutlinedIcon />,
    title: "Free shipping",
    text: `Orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)} ship for free. Shipping times are listed on every product.`,
  },
  {
    icon: <LockOutlinedIcon />,
    title: "Secure checkout",
    text: "Pay by card through Stripe, or choose cash on delivery. Your card details never touch our servers.",
  },
  {
    icon: <FavoriteBorderOutlinedIcon />,
    title: "Real reviews",
    text: "Ratings and reviews from other shoppers help you decide with confidence.",
  },
];

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        width: 48,
        height: 48,
        borderRadius: "50%",
        bgcolor: colors.imageBg,
        color: colors.accent,
        display: "grid",
        placeItems: "center",
        mb: 2,
      }}
    >
      {children}
    </Box>
  );
}

export default function AboutContent() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
      {/* Hero */}
      <Box sx={{ maxWidth: 760 }}>
        <Typography sx={{ fontSize: "0.8rem", letterSpacing: "0.14em", textTransform: "uppercase", color: colors.accent, fontWeight: 600 }}>
          About us
        </Typography>
        <Typography
          component="h1"
          sx={{ fontSize: { xs: "2.5rem", md: "3.75rem" }, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.08, mt: 1.5 }}
        >
          Good things for everyday life.
        </Typography>
        <Typography sx={{ fontSize: { xs: "1.1rem", md: "1.25rem" }, color: colors.muted, lineHeight: 1.7, mt: 3 }}>
          {SITE.name} is a small online shop for the things you reach for every day, from beauty and fragrances
          to home, kitchen and tech. We keep it simple: clear prices, honest product details, and a checkout that
          takes a minute.
        </Typography>
      </Box>

      {/* Values */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          gap: 2,
          mt: { xs: 6, md: 8 },
        }}
      >
        {values.map((value) => (
          <Card key={value.title}>
            <IconCircle>{value.icon}</IconCircle>
            <Typography sx={{ fontSize: "1.15rem", fontWeight: 600, mb: 1 }}>{value.title}</Typography>
            <Typography sx={{ color: colors.muted, lineHeight: 1.6 }}>{value.text}</Typography>
          </Card>
        ))}
      </Box>

      {/* Story */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1.4fr" },
          gap: { xs: 2, md: 6 },
          mt: { xs: 6, md: 10 },
          pt: { xs: 4, md: 6 },
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <Typography component="h2" sx={{ fontSize: { xs: "1.75rem", md: "2.25rem" }, fontWeight: 700, letterSpacing: "-0.02em" }}>
          How we work
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Typography sx={{ color: colors.muted, lineHeight: 1.8, fontSize: "1.05rem" }}>
            Every product page shows what you need before you buy: photos, stock, shipping time, warranty and
            return policy. No surprises at checkout.
          </Typography>
          <Typography sx={{ color: colors.muted, lineHeight: 1.8, fontSize: "1.05rem" }}>
            Have a question about an order or a product? We&apos;re happy to help. Get in touch and a real person
            will answer.
          </Typography>
        </Box>
      </Box>

      {/* Call to action */}
      <Box
        sx={{
          mt: { xs: 6, md: 10 },
          p: { xs: 4, md: 6 },
          borderRadius: "24px",
          bgcolor: colors.ink,
          color: "#fff",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 3,
        }}
      >
        <Box>
          <Typography sx={{ fontSize: { xs: "1.6rem", md: "2rem" }, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Ready to find something you&apos;ll love?
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.7)", mt: 1 }}>Browse the shop or reach out with any question.</Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
          <Button component={Link} href="/" variant="contained" size="large" endIcon={<ArrowForwardIcon />} sx={{ py: 1.25 }}>
            Shop now
          </Button>
          <Button
            component={Link}
            href="/contact"
            variant="outlined"
            size="large"
            sx={{ py: 1.25, color: "#fff", borderColor: "rgba(255,255,255,0.5)", "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.08)" } }}
          >
            Contact us
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
