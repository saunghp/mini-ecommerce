"use client";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { ProductDetails } from "@/types/general-types";

// Fetch one product by id, e.g. /products/1
export const useProduct = (id: string) => {
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const response = await axios.get<ProductDetails>(`${BASE_URL}/products/${id}`);
      return response.data;
    },
    retry: false, // a wrong id is a 404, no point retrying
  });
};
