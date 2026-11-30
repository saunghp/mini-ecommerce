import React from "react";
import { Product } from "@/types/general-types";
import Image from "next/image";
import { Typography } from "@mui/material";
import CustomButtom from "../CustomButtom";

interface ProductProps {
  product: Product;
}

function ProductCard({ product }: ProductProps) {
  const { id, title, price, thumbnail, category } = product;
  return (
    <div className="w-full shadow-md border-gray-100 border-2 rounded-md h-full">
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
      <CustomButtom product={product}/>
      
    </div>
  );
}

export default ProductCard;
