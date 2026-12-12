import React from "react";
import Link from "next/link";
import { Box, Button, Container, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { colors } from "@/theme/theme";
import CheckoutSteps from "./CheckoutSteps";

interface Props {
  title: string;
  step: number;
  backHref: string;
  backLabel: string;
  children: React.ReactNode;
}

// Shared page frame for /checkout and /place-order: back link, title, steps.
export default function CheckoutLayout({ title, step, backHref, backLabel, children }: Props) {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <Button
        component={Link}
        href={backHref}
        startIcon={<ChevronLeftIcon />}
        sx={{ color: colors.muted, fontWeight: 400, px: 1, ml: -1, "&:hover": { color: colors.ink, bgcolor: "transparent" } }}
      >
        {backLabel}
      </Button>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
          gap: 2,
          mt: 2,
          mb: { xs: 3, md: 4 },
        }}
      >
        <Typography component="h1" sx={{ fontSize: { xs: "2.25rem", md: "3.25rem" }, fontWeight: 700, letterSpacing: "-0.03em" }}>
          {title}
        </Typography>
        <CheckoutSteps active={step} />
      </Box>

      {children}
    </Container>
  );
}

// Plain card used for form sections and empty states
export function Card({ children, sx }: { children: React.ReactNode; sx?: object }) {
  return (
    <Box
      sx={{
        p: { xs: 3, md: 3.5 },
        bgcolor: colors.paper,
        border: `1px solid ${colors.border}`,
        borderRadius: "20px",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}

// Centered message + button, e.g. "Your cart is empty."
export function EmptyState({ message, href, action }: { message: string; href: string; action: string }) {
  return (
    <Card sx={{ textAlign: "center", py: { xs: 8, md: 10 } }}>
      <Typography sx={{ fontSize: "1.25rem", fontWeight: 500, mb: 3 }}>{message}</Typography>
      <Button component={Link} href={href} variant="contained" size="large" sx={{ px: 4, py: 1.25 }}>
        {action}
      </Button>
    </Card>
  );
}
