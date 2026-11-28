import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CartBadge from "@mui/material/Badge";

export default function CustomBadge() {
  return (
    <IconButton aria-label="View cart with 2 items">
      <CartBadge
        badgeContent={2}
        color="warning"
        overlap="circular"
        sx={{
          "& .MuiBadge-badge": {
            top: -4,
            right: -6,
          },
        }}
      >
        <ShoppingCartIcon
          sx={{ color: { xs: "#fff", md: "red", lg: "violet" } }}
          fontSize="small"
        />
      </CartBadge>
    </IconButton>
  );
}
