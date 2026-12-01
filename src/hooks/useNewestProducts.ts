import { useQuery } from "@tanstack/react-query";
import type { ProductsItem } from "../types/types";

function useNewestProducts() {
  return useQuery({
    queryKey: ["newestProducts"],
    queryFn: async (): Promise<ProductsItem[]> => {
      const response = await fetch("http://localhost:8000/products?_sort=id&_order=desc");

      if (!response.ok) {
        throw new Error("خطا در دریافت محصولات تخفیف دار");
      }

      return response.json();
    },
    staleTime: 1000 * 60,
  });
}

export default useNewestProducts;
