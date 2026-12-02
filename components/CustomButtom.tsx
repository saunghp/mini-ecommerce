import React from "react";
import {Button} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useCartStore } from "@/store/useCartStore";

function CustomButtom({onClick}: {onClick: () => void}) {
  return (
    <div>
      <Button
        sx={{mt: 2, mb: 3}}
        variant="outlined"
        startIcon = {<ShoppingCartIcon/>}
        onClick={onClick}     
      >
        ADD TO CART
      </Button>
    </div>
  );
}

export default CustomButtom;
