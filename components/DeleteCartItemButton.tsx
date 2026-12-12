"use client";
import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Tooltip,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { useCartStore } from "@/store/useCartStore";

interface Props {
  id: number;
  title: string;
  size?: "small" | "medium";
}

export default function DeleteCartItemButton({ id, title, size = "medium" }: Props) {
  const [open, setOpen] = useState(false);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const handleConfirm = () => {
    removeFromCart(id);
    setOpen(false);
  };

  return (
    <>
      <Tooltip title="Remove">
        <IconButton
          aria-label={`Remove ${title}`}
          size={size}
          onClick={() => setOpen(true)}
          sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
        >
          <DeleteOutlineIcon fontSize={size} />
        </IconButton>
      </Tooltip>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Remove item?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to remove <strong>{title}</strong> from your cart?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} variant="outlined" autoFocus>
            Cancel
          </Button>
          <Button onClick={handleConfirm} variant="contained">
            Remove
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
