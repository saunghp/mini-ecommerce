"use client";
import React from "react";
import { Box, Skeleton, Typography } from "@mui/material";
import { useCategories } from "@/hooks/useCategories";
import { useCategoryStore } from "@/store/useCategoryStore";
import Category from "./Category";

type CategoryType = { name: string; slug: string };

function Categories() {
  const { data: categories, isLoading, isError } = useCategories();
  const selectedCategory = useCategoryStore((state) => state.selectedCategory);

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", gap: 1.5 }}>
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} variant="rounded" width={140} height={48} sx={{ borderRadius: 999 }} />
        ))}
      </Box>
    );
  }
  if (isError) return <Typography color="error">Could not load categories.</Typography>;

  const firstSix: CategoryType[] = categories?.slice(0, 6) ?? [];
  const selectedName = firstSix.find((c) => c.slug === selectedCategory)?.name;

  return (
    <Box>
      {/* Category pills (scroll sideways on small screens) */}
      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          overflowX: "auto",
          pb: 1,
          scrollbarWidth: "none",
        }}
      >
        {firstSix.map((category) => (
          <Category key={category.slug} category={category} />
        ))}
      </Box>

      {/* Heading for the selected category */}
      {selectedName && (
        <Typography
          component="h1"
          sx={{
            fontSize: { xs: "2rem", md: "2.75rem" },
            fontWeight: 700,
            letterSpacing: "-0.03em",
            mt: { xs: 4, md: 6 },
          }}
        >
          {selectedName}
        </Typography>
      )}
    </Box>
  );
}

export default Categories;
