import { Reveal } from "@awesome-reveal/react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import { FaArrowLeft } from "react-icons/fa";
import { LuShoppingBag } from "react-icons/lu";

import CartItem from "../../components/ui/CartItem";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import ErrorState from "../../components/ui/ErrorState";

import { CartContext } from "../../context/CartContext";

function CartPage() {
  const { cartItems, totalPrice, totalQty, totalOriginalPrice } = useContext(CartContext);

  const results = useQueries({
    queries: cartItems.map((item) => ({
      queryKey: ["product", item.id],
      queryFn: async () => {
        const response = await fetch(`https://tech-market-nrux.onrender.com/products/${item.id}`);

        if (!response.ok) {
          throw new Error("خطا در دریافت اطلاعات محصول");
        }

        return response.json();
      },
    })),
  });

  const isLoading = results.some((result) => result.isLoading);
  const isError = results.some((result) => result.isError);

  const totalDiscount = totalOriginalPrice - totalPrice;

  if (cartItems.length === 0) {
    return (
      <section className="container mt-10 mb-40">
        <h1 className="font-vazirBold text-zinc-800 text-3xl mb-8">سبد خرید</h1>

        <div className="w-full py-10 border border-gray-200 shadow-custom rounded-2xl">
          <Reveal threshold={0.3} duration={1000}>
            <div className="flex flex-col justify-center items-center">
              <LuShoppingBag className="text-gray-400 mb-4" size={35} />

              <h3 className="text-zinc-700 font-vazirBold">سبد خرید شما خالی است</h3>

              <p className="text-gray-500 text-sm mt-2">محصولات مورد علاقه خود را به سبد اضافه کنید.</p>

              <Link to="/products" className="mt-6">
                <Button variant="primary" className="flex items-center gap-x-2">
                  <span>شروع خرید</span>
                  <FaArrowLeft />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (isLoading) return <Loader />;

  if (isError) {
    return <ErrorState title="خطا" subtitle="دریافت اطلاعات محصولات ناموفق بود" />;
  }

  const products = results.map((result) => result.data);

  return (
    <section className="container mt-10 mb-40">
      <h1 className="font-vazirBold text-zinc-800 text-3xl mb-8">سبد خرید</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="w-full lg:w-[70%]">
          <Reveal threshold={0.3} duration={1000}>
            <ul className="flex flex-col gap-y-6">
              {cartItems
                .map((item, index) => (
                  <li key={item.id}>
                    <CartItem id={item.id} product={products[index]} />
                  </li>
                ))
                .reverse()}
            </ul>
          </Reveal>
        </div>

        {/* Cart Summary */}
        <aside className="sticky top-39 w-full lg:w-[30%] border border-gray-200 shadow-custom rounded-2xl py-4 px-5 h-fit">
          <h3 className="text-zinc-800 font-vazirBold mb-3">خلاصه سفارش</h3>

          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-gray-700">قیمت کالاها ({totalQty})</span>

            <span className="text-sm text-gray-700 font-vazirMedium">{totalOriginalPrice?.toLocaleString()} تومان</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 font-vazirMedium">سود شما از خرید</span>

            <span className="text-sm text-green-700 font-vazirMedium">{totalDiscount?.toLocaleString()} تومان</span>
          </div>

          <span className="flex w-full border border-gray-200 my-4" />

          <div className="flex items-center justify-between">
            <span className="font-vazirBold text-sm text-zinc-800">مجموع سبد خرید</span>

            <span className="font-vazirBold text-blue-700">{totalPrice?.toLocaleString()} تومان</span>
          </div>

          <Button className="flex items-center gap-x-2 mt-5 w-full justify-center" variant="primary">
            <span>ادامه فرایند خرید</span>
            <FaArrowLeft />
          </Button>
        </aside>
      </div>
    </section>
  );
}

export default CartPage;
