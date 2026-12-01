import Button from "../../components/ui/Button";
import { Link } from "react-router-dom";
import HeroCard from "../../components/ui/HeroCard";
import { HeroCardDatas } from "../../data/static/HeroCardDatas";
import { Reveal } from "@awesome-reveal/react";
// import HeroCount from "../../components/ui/HeroCount";
import SectionHeader from "../../components/ui/SectionHeader";
import { FaArrowLeft } from "react-icons/fa";
import useDiscountedProducts from "../../hooks/useDiscountedProducts";
import useBestSellingProducts from "../../hooks/useBestSellingProducts.ts";
import { PuffLoader } from "react-spinners";
import ProductSlider from "../../components/ui/ProductSlider.tsx";

function HomePage() {
  const bestSellingProducts = useBestSellingProducts();
  const discountedProducts = useDiscountedProducts();

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 border-b border-gray-200 bg-linear-to-b from-blue-50 to-white">
        <div className="container flex gap-6">
          {/* Right */}
          <div className="w-full mt-6">
            <Reveal duration={1000}>
              <span className="px-2 py-1 text-xs text-blue-800 bg-blue-200 rounded-full font-vazirMedium">
                ارسال رایگان برای خرید بالای ۵ میلیون تومان
              </span>

              <h1 className="mt-6 text-5xl leading-15 font-vazirBold text-zinc-800">
                فناوری روز دنیا، <br />
                <span className="text-blue-700">با ضمانت اصالت کالا</span>
              </h1>

              <p className="max-w-lg mt-6 leading-8 text-zinc-500 font-vazirMedium">
                از جدیدترین گوشی‌های هوشمند و لپ‌تاپ‌های حرفه‌ای تا لوازم جانبی کاربردی — همه در یک فروشگاه، با قیمت شفاف و ارسال سریع به سراسر ایران.
              </p>

              <Link to="/products">
                <Button variant="primary" className="flex items-center gap-x-2 mt-4">
                  <span>مشاهده محصولات</span>
                  <FaArrowLeft />
                </Button>
              </Link>

              {/* Counts */}
              <dl className="flex items-center gap-x-10 mt-8 *:w-20">
                {/* <HeroCount title="مشتری راضی" count={5000} plus="+" /> */}
                {/* <HeroCount title="کالای متنوع" count={850} plus="+" /> */}
                {/* <HeroCount title="ساعته پشتیبانی" count={24} plus="" /> */}
              </dl>
            </Reveal>
          </div>

          {/* Left */}
          <div className="w-full">
            <img src="../../../public/images/hero.webp" alt="hero section" className="shadow-lg rounded-xl" />
          </div>
        </div>
      </section>

      {/* Hero Cards */}
      <section className="bg-gray-50 py-9">
        <div className="container">
          <ul className="flex gap-x-12">
            {HeroCardDatas.map((item) => (
              <HeroCard key={item.id} {...item} />
            ))}
          </ul>
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="container my-20">
        {/* Swiper Slider */}
        <SectionHeader title="پیشنهاد ویژه" description="منتخبی از پرفروش‌ترین کالاهای فروشگاه" link="/products" />

        <div>
          <Reveal threshold={0.3} duration={1000}>
            {bestSellingProducts.isLoading ? (
              <div className="flex items-center justify-center h-144 ">
                <PuffLoader color="#0075f6" size={25} />
              </div>
            ) : (
              <ProductSlider datas={bestSellingProducts.data} />
            )}
          </Reveal>
        </div>
      </section>

      {/* Discounted Products */}
      <section className="container my-20">
        {/* Swiper Slider */}
        <SectionHeader title="تخفیف‌های شگفت‌انگیز" description="بیشترین درصد تخفیف در میان محصولات موجود" link="/products" />

        <div>
          <Reveal threshold={0.3} duration={1000}>
            {discountedProducts.isLoading ? (
              <div className="flex items-center justify-center h-144">
                <PuffLoader color="#0075f6" size={25} />
              </div>
            ) : (
              <ProductSlider datas={discountedProducts?.data} />
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default HomePage;
