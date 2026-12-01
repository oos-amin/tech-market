import { BiTrash } from "react-icons/bi";
import { FiMinus, FiPlus } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import type { ProductsItem } from "../../types/types";

type ProductType = {
  id: number | string;
  product: ProductsItem;
};

function CartItem({ id, product }: ProductType) {
  const { increaseProductQty, decreaseProductQty, getProductQty, removeAllProductQtys } = useContext(CartContext);

  const discountedPrice = product.price * (1 - product.discount / 100);

  return (
    <div className="flex items-center gap-x-4 p-4 shadow-custom rounded-2xl border border-gray-200">
      <Link to={`/products/${id}`} className="flex aspect-square shrink-0 w-25 h-25 border bg-white border-gray-200 p-2.5 rounded-xl">
        <img src={product.images?.[0]} alt={product.title} className="w-full h-full object-contain" />
      </Link>

      <div className="grow">
        <h3 className="text-sm font-vazirMedium text-zinc-700 line-clamp-1 hover:text-blue-600 transition-colors">
          <Link to={`/products/${id}`}>{product.title}</Link>
        </h3>

        {/* Price & Discount */}
        <div className="h-16">
          {product.discount === 0 ? (
            <p className="text-gray-500 flex h-full items-end pb-2">{discountedPrice?.toLocaleString()} تومان</p>
          ) : (
            <>
              <div className="flex items-center gap-x-1 py-2">
                <p className="text-sm text-gray-500 line-through">{product.price?.toLocaleString()}</p>
                <span className="inline-flex text-white bg-red-500 text-xs w-8.5 h-5 items-center justify-center rounded-xl">
                  %{product.discount}
                </span>
              </div>
              <p className="text-gray-500">{discountedPrice?.toLocaleString()} تومان</p>
            </>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-x-2 justify-between overflow-hidden items-center w-29 rounded-xl border border-gray-300">
            <button
              onClick={() => {
                increaseProductQty(id);
              }}
              className="flex justify-center items-center w-9 h-9 rounded-xl hover:bg-gray-200 active:bg-gray-300 transition-colors cursor-pointer"
            >
              <FiPlus size={10} />
            </button>

            <span className="text-zinc-600 font-vazirMedium text-sm">{getProductQty(id)}</span>

            <button
              onClick={() => {
                decreaseProductQty(id);
                if (getProductQty(id) === 1) toast.error("محصول از سبد خرید حذف شد");
              }}
              className="flex justify-center items-center w-9 h-9 rounded-xl hover:bg-gray-200 active:bg-gray-300 transition-colors cursor-pointer"
            >
              {getProductQty(id) === 1 ? <BiTrash className="text-gray-500" size={16} /> : <FiMinus size={10} />}
            </button>
          </div>

          <div className="flex items-center gap-x-2">
            <button
              onClick={() => {
                removeAllProductQtys(id);
                toast.error("محصول از سبد خرید حذف شد");
              }}
              className="flex justify-center items-center w-8 h-8 cursor-pointer hover:bg-gray-200 active:bg-gray-300 transition-all duration-250 rounded-xl"
            >
              <BiTrash className="text-gray-500" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
