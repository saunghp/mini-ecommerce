"use client";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useCartStore } from "@/store/useCartStore";
import { useHasMounted } from "@/hooks/useHasMounted";
import { colors } from "@/theme/theme";

// Round cart button in the navbar. Opens the cart drawer.
export default function CustomBadge({ active = false }: { active?: boolean }) {
  const cart = useCartStore((state) => state.cart);
  const openCart = useCartStore((state) => state.openCart);
  const hasMounted = useHasMounted();

  const itemCount = hasMounted ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;

  return (
    <IconButton
      onClick={openCart}
      aria-label={`Open cart, ${itemCount} items`}
      sx={{
        width: 44,
        height: 44,
        border: "1px solid",
        borderColor: active ? colors.ink : colors.border,
        bgcolor: active ? colors.ink : colors.paper,
        color: active ? "#fff" : colors.ink,
        "&:hover": { bgcolor: active ? "#000" : colors.imageBg },
      }}
    >
      <Badge
        badgeContent={itemCount}
        color="primary"
        sx={{
          "& .MuiBadge-badge": {
            top: -10,
            right: -12,
            border: `2px solid ${colors.background}`,
            fontWeight: 600,
          },
        }}
      >
        <ShoppingBagOutlinedIcon fontSize="small" />
      </Badge>
    </IconButton>
  );
}
