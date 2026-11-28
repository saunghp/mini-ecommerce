import React from "react";
import { Product } from "@/types/general-types";
import Image from "next/image";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

interface ProductProps {
  product: Product;
}

function ProductCard({ product }: ProductProps) {
  const { id, title, price, thumbnail, category } = product;
  return (
    <div className="w-full shadow-xs border-gray-100 border-2 rounded-md">
      <Image
        src={thumbnail}
        alt={title}
        width={300}
        height={300}
        className="mx-auto"
        style={{ width: 150, objectFit: "cover"}}
      />
      <h3>{title}</h3>
      <p>Price: ${price}</p>
      
      <button className="w-[90%] mt-5 mb-3 p-1.5 rounded-lg border border-gray-700 text-blue-600
                   inline-flex items-center justify-center gap-1
                   whitespace-nowrap text-sm md:text-base">
        <IconButton>
        <ShoppingCartIcon sx={{ color: "blue" }}
          fontSize="small" />
      </IconButton>
      Add to Cart </button>
    </div>
  );
}

export default ProductCard;
