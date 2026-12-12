"use client";
import { createTheme } from "@mui/material/styles";

// All the colors of the design in one place
export const colors = {
  background: "#F8F5F0", // warm beige page background
  paper: "#FFFFFF", // cards
  border: "#ECE5DC", // thin card borders
  imageBg: "#F2ECE5", // box behind product images
  ink: "#1F1A17", // main text + dark buttons
  muted: "#766C63", // secondary text
  accent: "#B5441E", // rust orange buttons
  accentHover: "#9C3816",
};

export const theme = createTheme({
  palette: {
    primary: { main: colors.accent, dark: colors.accentHover, contrastText: "#fff" },
    text: { primary: colors.ink, secondary: colors.muted },
    background: { default: colors.background, paper: colors.paper },
    divider: colors.border,
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Arial, sans-serif",
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { backgroundColor: colors.background } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 999, // pill shape
          fontWeight: 600,
          fontSize: "1rem",
          paddingInline: 22,
        },
        outlined: {
          borderColor: colors.ink,
          color: colors.ink,
          "&:hover": { borderColor: colors.ink, backgroundColor: "rgba(31,26,23,0.04)" },
        },
      },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: 20, padding: 8 } },
    },
  },
});
