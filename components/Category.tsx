import { Grid, Box } from "@mui/material";
import Image from "next/image";
import Typography from "@mui/material/Typography";
import { useCategoryStore } from "@/store/useCategoryStore";

type CategoryType = {
  name: string;
  slug: string;
};

interface CategoryProps {
  category: CategoryType;
  categoryImage: string;
  lastChild: boolean;
  nextIsActive: boolean;
}

function Category({ category, categoryImage, lastChild, nextIsActive}: CategoryProps) {
  const { selectedCategory , setSelectedCategory} = useCategoryStore(); 
  const isActive = selectedCategory === category.slug;
  return (
    <Grid
      size={{ xs: 6,  md: 4, lg: 2 }}
      sx={{ position: "relative", 
      backgroundColor: isActive? "green": "transparent",
      color: isActive? "#fff": "#333",}}
    onClick={() => setSelectedCategory(category.slug)}
    >
      <Box
        sx={{
          border: "2rem solid transparent",
          width: 0,
          position: "absolute",
          bottom: "-3rem",
          left: 0,
          right: 0,
          margin: "auto",
          borderTopColor: isActive ? "green" : "transparent",
        }}
      ></Box>
      <Box
        sx={{
          borderRight: lastChild || isActive || nextIsActive ? "none" : "1px solid",
          textAlign: "center",
          margin: "2rem 0",
          cursor: "pointer",
          //bgcolor: isSelected ? "green" : "transparent",
        }}
      >
        <Image
          src={categoryImage}
          alt={category.name}
          width={500}
          height={500}
          style={{width: 50, height:50, margin:"auto"}}
        />
        <Typography component="h2" sx={{mt:2}} >
          {category.name}
        </Typography>
      </Box>
    </Grid>
  );
}

export default Category;
