import { LuSearch } from "react-icons/lu";
import type { ProductsItem } from "../../types/types";
import { useEffect, useRef, useState } from "react";
import SearchResult from "./SearchResult";
import { PuffLoader } from "react-spinners";

function Search() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<ProductsItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!query.trim()) {
      setProducts([]);
      setError("");
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setProducts([]);
        setIsLoading(true);
        setError("");

        const response = await fetch(`https://tech-market-nrux.onrender.com/products?q=${encodeURIComponent(query.trim())}&_limit=8`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("خطا در دریافت محصولات");
        }

        const data: ProductsItem[] = await response.json();

        setProducts(data);
      } catch (error) {
        setProducts([]);
        setError("خطا در دریافت محصولات");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) setIsOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <form className="relative flex items-center bg-gray-100 border border-gray-300 grow rounded-xl" ref={searchRef}>
      <span className="absolute right-3.5">
        <LuSearch size={19} className="text-gray-500 cursor-text" />
      </span>

      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIsOpen(true);
        }}
        className="w-full py-2.5 pl-4 pr-12 text-gray-500 rounded-xl placeholder:text-gray-400 placeholder:text-sm placeholder:font-vazirMedium outline-0 focus:ring-2 focus:ring-blue-500 transition-all duration-250"
        placeholder="جستجوی محصول، برند یا دسته‌بندی…"
      />

      {isLoading && <SearchResult loader={<PuffLoader size={25} color="#0075f6" />} />}

      {error && <SearchResult error={error} />}

      {isOpen && !isLoading && !error && query.trim() !== "" && (
        <SearchResult
          products={products}
          onClose={() => {
            setIsOpen(false);
            setQuery("");
          }}
        />
      )}
    </form>
  );
}

export default Search;
