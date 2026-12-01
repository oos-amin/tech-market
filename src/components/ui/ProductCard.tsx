import { Link } from "react-router-dom";
import { FaRegStar } from "react-icons/fa6";
import { FaStar } from "react-icons/fa6";
import type { ProductsItem } from "../../types/types";

function ProductCard({ id, brand, title, rating, images, price, discount, stock }: ProductsItem) {
  const discountedPrice = price * (1 - discount / 100);
  const isAvailable = stock > 0;

  return (
    <article className="shadow-lg border border-gray-200 bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-250 group">
      <header className="aspect-square p-8">
        <Link to={`/products/${id}`} className="flex h-full items-center justify-center">
          <img
            src={images?.[0]}
            loading="lazy"
            alt={title}
            className="h-full w-full object-contain group-hover:scale-105 transition-all duration-250"
          />
        </Link>
      </header>

      <footer className="p-4">
        <span className="block mb-2 text-xs text-zinc-600 font-vazirMedium">{brand}</span>
        <h3 className="text-sm font-vazirMedium  text-zinc-700 leading-7 line-clamp-2 hover:text-blue-600 transition-colors duration-250">
          <Link to={`/products/${id}`} className="flex h-14">
            {title}
          </Link>
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-x-2">
          <div className="flex items-center my-3.5 gap-x-1">
            <FaStar className="text-amber-400 text-sm" />
            <FaStar className="text-amber-400 text-sm" />
            <FaStar className="text-amber-400 text-sm" />
            <FaStar className="text-amber-400 text-sm" />
            <FaRegStar className="text-gray-400 text-sm" />
          </div>

          <span className="text-sm text-zinc-500">({rating.count})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-x-3">
          {isAvailable === false ? (
            <span className="text-red-700 font-vazirMedium h-13">ناموجود</span>
          ) : discount > 0 ? (
            <>
              <span className="text-xs text-red-700 bg-red-100 px-3 py-0.5 rounded-full">%{discount} تخفیف</span>
              <span className="font-vazirBold text-zinc-700 text-lg">
                {discountedPrice.toLocaleString("en-US")} <span className="text-xs font-vazirMedium text-gray-400">تومان</span>
              </span>
            </>
          ) : (
            <>
              <span className="font-vazirBold text-zinc-700 text-lg h-13">
                {discountedPrice.toLocaleString("en-US")} <span className="text-xs font-vazirMedium text-gray-400">تومان</span>
              </span>
            </>
          )}
        </div>

        {discount > 0 && (
          <span className="line-through tracking-widest text-gray-500 flex font-vazirMedium">{isAvailable && price.toLocaleString("en-US")}</span>
        )}
      </footer>
    </article>
  );
}

export default ProductCard;
