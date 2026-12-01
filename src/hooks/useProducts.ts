import { useQuery } from "@tanstack/react-query";
import type { ProductsItem } from "../types/types";

function useProduct() {
  return useQuery({
    queryKey: ["prdocuts"],
    queryFn: async (): Promise<ProductsItem[]> => {
      const response = await fetch("https://tech-market-nrux.onrender.com/products");

      if (!response.ok) {
        throw new Error("خطا در دریافت محصولات ");
      }

      return response.json();
    },
    staleTime: 1000 * 60,
  });
}

export default useProduct;
