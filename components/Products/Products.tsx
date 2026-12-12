"use client"
import React from 'react'
import { Box, Skeleton, Typography } from '@mui/material';
import { useProductsByCategory } from '@/hooks/useProductsByCategory'
import ProductCard from './ProductCard';
import { Product } from '@/types/general-types';

const gridSx = {
  display: "grid",
  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)" },
  gap: 3,
  mt: 4,
};

function Products() {
  const { data: productData, isLoading, isError } = useProductsByCategory();

  if (isLoading) {
    return (
      <Box sx={gridSx}>
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} variant="rounded" height={380} sx={{ borderRadius: "20px" }} />
        ))}
      </Box>
    );
  }
  if (isError) return <Typography color="error" sx={{ mt: 4 }}>Could not load products.</Typography>;

  return (
    <Box sx={gridSx}>
      {productData?.products?.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Box>
  )
}

export default Products
