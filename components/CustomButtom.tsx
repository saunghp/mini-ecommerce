import React from "react";
import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

function CustomButtom({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="contained" startIcon={<AddIcon />} onClick={onClick} sx={{ py: 1, px: 2.5, whiteSpace: "nowrap" }}>
      Add to cart
    </Button>
  );
}

export default CustomButtom;
