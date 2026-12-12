import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import { colors } from "@/theme/theme";

const steps = ["Cart", "Checkout", "Place order"];

// "Cart — Checkout — Place order" progress bar. `active` is the index of the current step.
export default function CheckoutSteps({ active }: { active: number }) {
  return (
    <Box component="ol" sx={{ display: "flex", alignItems: "center", gap: { xs: 1, sm: 1.5 }, p: 0, m: 0, listStyle: "none" }}>
      {steps.map((label, index) => {
        const done = index < active;
        const current = index === active;
        return (
          <Box
            component="li"
            key={label}
            aria-current={current ? "step" : undefined}
            sx={{ display: "flex", alignItems: "center", gap: { xs: 1, sm: 1.5 } }}
          >
            {index > 0 && <Box sx={{ width: { xs: 16, sm: 40 }, height: "1px", bgcolor: colors.border }} />}
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                fontSize: "0.85rem",
                fontWeight: 600,
                bgcolor: current ? colors.ink : done ? colors.accent : colors.imageBg,
                color: current || done ? "#fff" : colors.muted,
              }}
            >
              {done ? <CheckIcon sx={{ fontSize: 16 }} /> : index + 1}
            </Box>
            <Typography
              sx={{
                fontSize: "0.95rem",
                fontWeight: current ? 600 : 400,
                color: current ? colors.ink : colors.muted,
                display: { xs: current ? "block" : "none", sm: "block" },
              }}
            >
              {label}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}
