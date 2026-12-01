import { FiHeart, FiShoppingCart, FiUser } from "react-icons/fi";
import { LuShoppingBag } from "react-icons/lu";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Search from "../ui/Search";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Header() {
  const { totalQty } = useContext(CartContext);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
      <section className="container flex items-center justify-between py-3.5 gap-x-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-x-2 text-zinc-800">
          <span className="flex items-center justify-center w-10 h-10 text-xl text-white bg-blue-700 rounded-xl font-vazirBold">
            <LuShoppingBag />
          </span>

          <span className="text-xl font-vazirBold">تک‌مارکت</span>
        </Link>

        {/* SearchBar */}
        <Search />

        {/* Actions */}
        <div className="flex items-center gap-x-4 *:text-zinc-600 *:hover:bg-gray-200 *:active:bg-gray-300 *:p-3  *:rounded-xl *:transition-all *:duration-250">
          <Link to="/register" className=" flex items-center gap-x-1.5 font-vazirMedium text-sm">
            <FiUser className="shrink" size={23} />
            <span className="w-full">ورود | ثبت‌نام</span>
          </Link>

          <Link to="/wishlist" className="relative">
            <FiHeart size={20} />
            <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-xs text-white bg-red-500 rounded-full">0</span>
          </Link>

          <Link to="/cart" className="relative">
            <FiShoppingCart size={20} />
            <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-xs text-white bg-blue-700 rounded-full">
              {totalQty}
            </span>
          </Link>
        </div>
      </section>

      <Navbar />
    </header>
  );
}

export default Header;
