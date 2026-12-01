import { useQuery } from "@tanstack/react-query";
import type { ProductsItem } from "../types/types";

function useDiscountedProducts() {
  return useQuery({
    queryKey: ["bestSellingProducts"],
    queryFn: async (): Promise<ProductsItem[]> => {
      const response = await fetch("https://tech-market-nrux.onrender.com/products?_sort=soldCount&_order=desc&_limit=8");

      if (!response.ok) {
        throw new Error("خطا در دریافت محصولات تخفیف دار");
      }

      return response.json();
    },
    staleTime: 1000 * 60,
  });
}

export default useDiscountedProducts;
