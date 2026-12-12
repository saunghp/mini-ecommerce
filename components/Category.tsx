import { ButtonBase, Typography } from "@mui/material";
import BrushOutlinedIcon from "@mui/icons-material/BrushOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import WeekendOutlinedIcon from "@mui/icons-material/WeekendOutlined";
import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import LightOutlinedIcon from "@mui/icons-material/LightOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import { useCategoryStore } from "@/store/useCategoryStore";
import { colors } from "@/theme/theme";

type CategoryType = {
  name: string;
  slug: string;
};

// One icon for each category slug
const categoryIcons: Record<string, React.ElementType> = {
  beauty: BrushOutlinedIcon,
  fragrances: SpaOutlinedIcon,
  furniture: WeekendOutlinedIcon,
  groceries: ShoppingBasketOutlinedIcon,
  "home-decoration": LightOutlinedIcon,
  "kitchen-accessories": RestaurantOutlinedIcon,
};

function Category({ category }: { category: CategoryType }) {
  const selectedCategory = useCategoryStore((state) => state.selectedCategory);
  const setSelectedCategory = useCategoryStore((state) => state.setSelectedCategory);
  const isActive = selectedCategory === category.slug;
  const Icon = categoryIcons[category.slug] ?? ShoppingBasketOutlinedIcon;

  return (
    <ButtonBase
      onClick={() => setSelectedCategory(category.slug)}
      aria-pressed={isActive}
      sx={{
        flexShrink: 0,
        gap: 1,
        px: 2.5,
        py: 1.25,
        borderRadius: 999,
        border: "1px solid",
        borderColor: isActive ? colors.ink : colors.border,
        bgcolor: isActive ? colors.ink : colors.paper,
        color: isActive ? "#fff" : colors.ink,
        transition: "background-color 0.2s, border-color 0.2s",
        "&:hover": { borderColor: colors.ink },
      }}
    >
      <Icon sx={{ fontSize: 20 }} />
      <Typography sx={{ fontSize: "1rem", fontWeight: isActive ? 600 : 400 }}>
        {category.name}
      </Typography>
    </ButtonBase>
  );
}

export default Category;
