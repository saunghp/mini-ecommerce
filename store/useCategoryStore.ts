import { create } from "zustand";

interface CategoryStore {
    selectedCategory: string|null;
    setSelectedCategory:(category: string|null)=>void
}
export const useCategoryStore = create<CategoryStore>((set)=>({
    selectedCategory: "beauty",
    setSelectedCategory:(category)=>set({selectedCategory:category})
}))