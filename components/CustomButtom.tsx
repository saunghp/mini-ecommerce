import React from "react";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function CustomButtom() {
  return (
    <div>
      <button
        className="w-[90%] mt-5 mb-3 p-1.5 rounded-lg border border-gray-700 text-blue-600
                       inline-flex items-center justify-center gap-1
                       whitespace-nowrap text-sm md:text-base"
      >
        <IconButton>
          <ShoppingCartIcon sx={{ color: "blue" }} fontSize="small" />
        </IconButton>
        Add to Cart{" "}
      </button>
    </div>
  );
}

export default CustomButtom;
