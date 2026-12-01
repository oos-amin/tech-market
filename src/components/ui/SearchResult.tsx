import { Link } from "react-router-dom";
import type { ProductsItem } from "../../types/types";
import type React from "react";

type SearchResultProps = {
  error?: string;
  products?: ProductsItem[];
  onClose?: () => void;
  loader?: React.ReactNode;
};

function SearchResult({ error, products, onClose, loader }: SearchResultProps) {
  return (
    <div className="absolute top-full mt-2 left-0 right-0 min-h-95 max-h-95 overflow-auto rounded-xl shadow-custom border border-gray-200 bg-white/96 backdrop-blur">
      <div className="relative flex flex-col gap-y-5 p-4">
        {products?.map((product) => (
          <div className="not-last:border-b not-last:border-b-gray-200 pb-4" key={product.id}>
            <Link to={`/products/${product.id}`} onClick={onClose} className="flex items-center gap-x-3">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-15 h-15 p-2 shrink-0 border border-gray-200 rounded-xl aspect-square object-contain"
              />
              <h4 className="line-clamp-1 text-sm text-zinc-700">{product.title}</h4>
            </Link>
          </div>
        ))}
        <span className="absolute left-0 right-0 top-40 flex justify-center items-center  text-zinc-800 font-vazirMedium text-lg">{loader}</span>
        <p className="absolute left-0 right-0 top-40 flex items-center justify-center text-gray-500 font-vazirMedium text-lg">{error}</p>
        {products?.length === 0 && <p className="absolute left-0 right-0 top-40 text-center text-gray-500 py-5">محصولی پیدا نشد.</p>}
      </div>
    </div>
  );
}

export default SearchResult;
