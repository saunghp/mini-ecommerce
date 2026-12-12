import React from "react";
import { Product } from "@/types/general-types";
import Image from "next/image";
import { Typography } from "@mui/material";
import CustomButtom from "../CustomButtom";
import { useCartStore } from "@/store/useCartStore";

interface ProductProps {
  product: Product;
}

function ProductCard({ product }: ProductProps) {
  const addToCart = useCartStore((state) => state.addToCart)
  const openCart = useCartStore((state) => state.openCart)
  const { id, title, price, thumbnail, category } = product;
  return (
    <div className="w-full h-full">
      <Image
        src={thumbnail}
        alt={title}
        width={300}
        height={300}
        className="mx-auto"
        style={{ width: 150, objectFit: "cover"}}
      />
      <Typography component="h3">{title}</Typography>
      <Typography>${price}</Typography>
      <CustomButtom
        onClick={() => {
          addToCart(product, 1)
          openCart()
        }}
      />
      
    </div>
  );
}

export default ProductCard;
