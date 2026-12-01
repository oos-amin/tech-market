import { FiMinus, FiPlus } from "react-icons/fi";
import { LuShoppingCart } from "react-icons/lu";
import { useParams } from "react-router-dom";
import Button from "../../components/ui/Button";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { BiHeart, BiTrash } from "react-icons/bi";
import { Reveal } from "@awesome-reveal/react";
import { FaRegStar, FaStar } from "react-icons/fa";
import { MdDoNotDisturb } from "react-icons/md";
import { LuTruck } from "react-icons/lu";
import { FiShield } from "react-icons/fi";
import { LuRefreshCcw } from "react-icons/lu";
import toast from "react-hot-toast";
import useProduct from "../../hooks/useProduct";
import Loader from "../../components/ui/Loader";
import ErrorState from "../../components/ui/ErrorState";

function ProductPage() {
  const { productId } = useParams();
  const { increaseProductQty, decreaseProductQty, getProductQty } = useContext(CartContext);
  const { data: product, isLoading, refetch } = useProduct(productId);

  if (isLoading) return <Loader />;
  if (!product) return <ErrorState title="خطا" subtitle="محصول مورد نظر یافت نشد" onClick={refetch} />;

  const discountedPrice = product.price * (1 - product.discount / 100);
  const isAvailable = product.stock > 0;

  return (
    <>
      {/* Image & Details Section */}
      <section className="container my-10">
        {/* Wrapper */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Image Section */}
          <div className="w-full lg:w-[50%] border border-gray-200 shadow-custom rounded-2xl bg-white">
            <Reveal as="header" className="p-20 aspect-square">
              <img src={product.images?.[0]} alt={product.title} loading="lazy" className="w-full h-full object-contain" />
            </Reveal>
          </div>

          {/* Details Section */}
          <div className="w-full lg:w-[50%]">
            <span className="text-blue-700 font-vazirMedium text-sm">{product.brand}</span>
            <h3 className="mt-3 text-2xl/relaxed text-zinc-700 font-vazirBold line-clamp-10">{product.title}</h3>

            {/* Rating & inStock */}
            <div className="flex items-center gap-x-4">
              <div className="flex items-center gap-x-2 my-2">
                <div className="flex items-center my-3.5 gap-x-1">
                  <FaStar className="text-amber-400 text-sm" />
                  <FaStar className="text-amber-400 text-sm" />
                  <FaStar className="text-amber-400 text-sm" />
                  <FaStar className="text-amber-400 text-sm" />
                  <FaRegStar className="text-gray-400 text-sm" />
                </div>

                <span className="text-gray-500 text-xs">({product.rating?.count})</span>
              </div>

              {!isAvailable ? (
                <span className="px-2 py-1 text-xs text-red-800 bg-red-200 rounded-full font-vazirMedium">ناموجود</span>
              ) : product.stock <= 5 ? (
                <span className="px-2 py-1 text-xs text-amber-600 bg-amber-100 rounded-full font-vazirMedium">
                  تنها {product.stock} عدد در انبار باقی مانده
                </span>
              ) : (
                <span className="px-2 py-1 text-xs text-green-800 bg-green-100 rounded-full font-vazirMedium">موجود در انبار</span>
              )}
            </div>

            {/* Price & Discount */}
            <div className="flex items-center gap-x-4 rounded-2xl bg-gray-100 p-5 mt-2 mb-6">
              {isAvailable === false ? (
                <span className="text-red-700 font-vazirMedium">محصول ناموجود می‌باشد</span>
              ) : product.discount > 0 ? (
                <>
                  <span className="px-2 py-1 text-xs text-red-700 bg-red-100 rounded-full font-vazirMedium">%{product.discount} تخفیف</span>
                  <span className="flex items-center  gap-x-2 text-zinc-800 font-vazirBold text-2xl tracking-widest">
                    {discountedPrice?.toLocaleString()} <span className="text-xs">تومان</span>
                  </span>
                  <span className="line-through text-gray-500 font-vazirMedium tracking-widest">{product.price?.toLocaleString()}</span>
                </>
              ) : (
                <>
                  <span className="flex items-center  gap-x-2 text-zinc-800 font-vazirBold text-2xl tracking-widest">
                    {product.price?.toLocaleString()} <span className="text-xs *:">تومان</span>
                  </span>
                </>
              )}
            </div>

            {/* Qty */}
            <div>
              {getProductQty(Number(productId)) === 0 ? (
                <Button
                  disabled={isAvailable === false}
                  onClick={() => {
                    increaseProductQty(Number(productId));
                    toast.success("محصول به سبد خرید اضافه شد");
                  }}
                  className={`flex items-center justify-center gap-x-2 mt-3.5 border border-gray-300 text-zinc-700 hover:bg-gray-100 active:bg-gray-200 transition-colors duration-250 ${isAvailable === false && "cursor-not-allowed! hover:bg-transparent! active:bg-transparent!"}`}
                >
                  {isAvailable === false ? (
                    <>
                      <MdDoNotDisturb size={16} />
                      <span>ناموجود</span>
                    </>
                  ) : (
                    <>
                      <LuShoppingCart size={16} />
                      <span>افزودن به سبد خرید</span>
                    </>
                  )}
                </Button>
              ) : (
                <div className="flex gap-x-2 justify-between overflow-hidden items-center w-[184.91px] h-11.5 rounded-xl border border-gray-300">
                  <button
                    onClick={() => {
                      increaseProductQty(Number(productId));
                    }}
                    className="flex justify-center items-center w-11 h-11 rounded-xl hover:bg-gray-200 active:bg-gray-300 transition-colors cursor-pointer"
                  >
                    <FiPlus size={10} />
                  </button>

                  <span className="text-zinc-600 font-vazirMedium text-sm">{getProductQty(Number(productId))}</span>

                  <button
                    onClick={() => {
                      decreaseProductQty(Number(productId));
                      if (getProductQty(Number(productId)) === 1) toast.error("محصول از سبد خرید حذف شد");
                    }}
                    className="flex justify-center items-center w-11 h-11 rounded-xl hover:bg-gray-200 active:bg-gray-300 transition-colors cursor-pointer"
                  >
                    {getProductQty(Number(productId)) === 1 ? <BiTrash className="text-gray-500" size={16} /> : <FiMinus size={10} />}
                  </button>
                </div>
              )}
            </div>

            {/* Favorite Button */}
            <div className="flex items-center  gap-x-3 mt-6">
              <button className="p-2 border border-gray-300 rounded-full cursor-pointer">
                <BiHeart size={20} className="text-gray-500" />
              </button>
              <span className="text-sm text-gray-500">افزودن به فهرست علاقه‌مندی‌ها</span>
            </div>

            <span className="flex my-8 w-full border border-gray-100"></span>

            {/* Guarantee */}
            <div className="flex flex-col gap-y-3">
              <div className="flex items-center gap-x-3">
                <LuTruck size={20} className="text-blue-600" />
                <span className="text-gray-500 text-sm">ارسال سریع به سراسر کشور</span>
              </div>

              <div className="flex items-center gap-x-3">
                <FiShield size={20} className="text-blue-600" />
                <span className="text-gray-500 text-sm">ضمانت اصالت و سلامت فیزیکی کالا</span>
              </div>

              <div className="flex items-center gap-x-3">
                <LuRefreshCcw size={20} className="text-blue-600" />
                <span className="text-gray-500 text-sm">۷ روز ضمانت بازگشت کالا</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description & Specification Section */}
      <section className="container my-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-[50%] p-4">
            <h2 className="text-lg font-vazirBold text-zinc-800 mb-4">معرفی محصول</h2>
            <p className="text-zinc-600 text-right text-sm leading-8 tracking-wide">{product.description}</p>
          </div>

          <div className="w-full lg:w-[50%] p-4">
            <h2 className="text-lg font-vazirBold text-zinc-800 mb-4">مشخصات فنی</h2>

            {/* Table */}
            <div className="border border-gray-200 rounded-xl shadow-xs *:flex *:items-center *:gap-x-4 *:p-4 *:even:bg-gray-100 ">
              {product.specifications?.map((item, index) => (
                <div key={index}>
                  <span className="flex w-32 text-gray-500 text-sm">{item.key}</span>
                  <span className="text-sm font-vazirMedium text-zinc-800">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductPage;
