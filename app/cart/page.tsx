 "use client";

import React from "react";
import { Typography } from "@mui/material";
import Image from "next/image";
import { useCartStore } from "@/store/useCartStore";
import QuantityButton from "./QuantityButton";
import Container from "@mui/material/Container";
import Table from "./BasicTable";
import BasicTable from "./BasicTable";

interface Column {
  id: "image" | "title" | "price" | "quantity" | "total";
  label: string;
  minWidth?: number;
  align?: "right";
  format?: (value: number) => string;
}

const columns: Column[] = [
  { id: "image", label: "Image", minWidth: 100 },
  { id: "title", label: "Title", minWidth: 200 },
  { id: "price", label: "Price", minWidth: 100, align: "right" },
  { id: "quantity", label: "Quantity", minWidth: 100, align: "right" },
  { id: "total", label: "Total", minWidth: 100, align: "right" }
];

function Cart() {
  const { cart } = useCartStore((state) => state);

  return (
    <>
      <Container sx={{ padding: 4, borderRadius: 2, marginTop: 4}}>
        <Typography variant="h4" sx={{ fontSize: '2rem', mb: 2 }}>
          Your Cart
        </Typography>
        {cart.length === 0 && (
          <Typography variant="body1">Your cart is empty.</Typography>
        )}
        {cart.length > 0 && <BasicTable />}
          
      </Container>
    </>
  );
}

export default Cart;
