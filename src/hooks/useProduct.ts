import { useQuery } from "@tanstack/react-query";
import type { ProductsItem } from "../types/types";

function useProduct(id: number | string | undefined) {
  return useQuery({
    queryKey: ["prdocut", id],
    queryFn: async (): Promise<ProductsItem> => {
      const response = await fetch(`https://tech-market-nrux.onrender.com/products/${id}`);

      if (!response.ok) {
        throw new Error("خطا در دریافت محصول ");
      }

      return response.json();
    },
    enabled: Boolean(id),
    staleTime: 1000 * 60,
  });
}

export default useProduct;
