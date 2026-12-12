import React from "react";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { Product } from "@/types/general-types";
import CustomButtom from "../CustomButtom";
import { useCartStore } from "@/store/useCartStore";
import { colors } from "@/theme/theme";

interface ProductProps {
  product: Product;
}

function ProductCard({ product }: ProductProps) {
  const addToCart = useCartStore((state) => state.addToCart)
  const openCart = useCartStore((state) => state.openCart)
  const { title, price, thumbnail, category } = product;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        p: 1.5,
        bgcolor: colors.paper,
        border: `1px solid ${colors.border}`,
        borderRadius: "20px",
        transition: "box-shadow 0.2s",
        "&:hover": { boxShadow: "0 8px 24px rgba(31,26,23,0.06)" },
      }}
    >
      {/* Image on a beige square */}
      <Box
        sx={{
          position: "relative",
          aspectRatio: "1 / 1",
          bgcolor: colors.imageBg,
          borderRadius: "14px",
          overflow: "hidden",
        }}
      >
        <Image
          src={thumbnail}
          alt={title}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
          style={{ objectFit: "contain", padding: "12%" }}
        />
      </Box>

      {/* Text */}
      <Box sx={{ px: 0.5, pt: 2, display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <Typography
          sx={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", color: colors.muted }}
        >
          {category}
        </Typography>
        <Typography component="h3" sx={{ fontSize: "1.125rem", mt: 0.5, lineHeight: 1.4 }}>
          {title}
        </Typography>

        {/* Price + button stay at the bottom of the card */}
        <Box
          sx={{
            mt: "auto",
            pt: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography sx={{ fontSize: "1.25rem", fontWeight: 700 }}>${price}</Typography>
          <CustomButtom
            onClick={() => {
              addToCart(product, 1)
              openCart()
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default ProductCard;
