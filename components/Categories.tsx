"use client";
import { useCategories } from "@/hooks/useCategories";
import React from "react";
import Category from "./Category";
import { Container, Grid } from "@mui/material";
import { categoriesImages } from "@/dummyData/data";
import { useCategoryStore } from "@/store/useCategoryStore";

function Categories() {
  const { data: categories, isLoading, isError } = useCategories();
  const images = categoriesImages;
  const { selectedCategory } = useCategoryStore();

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;
  return (
    <div>
      <div>
        <Grid
          container
          sx={{
            border: "1px solid #333",
          }}
        >
          {categories
            ?.slice(0, 6)
            .map((category: { name: string; slug: string }, index: number) => {
              const lastChild = categories?.slice(0, 6).length - 1 === index;
              const nextIsActive = categories?.slice(0, 6)[index + 1]?.slug === selectedCategory;
              return (
                <React.Fragment key={index}>
                  <Category
                    category={category}
                    categoryImage={images[index]}
                    lastChild={lastChild}
                    nextIsActive={nextIsActive}
                  />
                </React.Fragment>
              );
            })}
        </Grid>
      </div>
    </div>
  );
}

export default Categories;
