import React from "react";
import {Button} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useCartStore } from "@/store/useCartStore";

function CustomButtom({product}) {
  const {cart, addToCart} = useCartStore((state)=>state)
  console.log("cart", cart)
  return (
    <div>
      <Button
        sx={{mt: 2, mb: 3}}
        variant="outlined"
        startIcon = {<ShoppingCartIcon/>}
        onClick={()=>addToCart(product,1)}     
      >
        ADD TO CART
      </Button>
    </div>
  );
}

export default CustomButtom;
