"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CustomBadge from "./CustomBadge";
import { colors } from "@/theme/theme";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: colors.background,
        color: colors.ink,
        borderBottom: `1px solid ${colors.border}`,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 76 } }}>
          {/* Hamburger (mobile only) */}
          <IconButton
            aria-label="open menu"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1, display: { sm: "none" }, color: colors.ink }}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Typography
            component={Link}
            href="/"
            sx={{ fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.02em", flexGrow: 1 }}
          >
            Saung
          </Typography>

          {/* Links (desktop only) */}
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 1, mr: 2 }}>
            {navItems.map((item) => (
              <Button
                key={item.href}
                component={Link}
                href={item.href}
                sx={{
                  color: pathname === item.href ? colors.ink : colors.muted,
                  fontWeight: pathname === item.href ? 600 : 400,
                  px: 1.5,
                  "&:hover": { bgcolor: "transparent", color: colors.ink },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Cart button: dark when you're on the cart page */}
          <CustomBadge active={pathname === "/cart"} />
        </Toolbar>
      </Container>

      {/* Mobile menu */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { sm: "none" }, "& .MuiDrawer-paper": { width: 260, bgcolor: colors.background } }}
      >
        <Typography sx={{ fontSize: "1.5rem", fontWeight: 700, p: 3 }}>Saung</Typography>
        <List>
          {navItems.map((item) => (
            <ListItemButton
              key={item.href}
              component={Link}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              selected={pathname === item.href}
              sx={{ px: 3 }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
