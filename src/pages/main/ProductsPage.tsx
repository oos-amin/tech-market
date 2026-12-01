import { Reveal } from "@awesome-reveal/react";
import ProductCard from "../../components/ui/ProductCard";
import useNewestProducts from "../../hooks/useNewestProducts";
import Loader from "../../components/ui/Loader";
import ErrorState from "../../components/ui/ErrorState";

function ProductsPage() {
  const newestProducts = useNewestProducts();
  if (newestProducts.isLoading) return <Loader />;
  if (!newestProducts.data) return <ErrorState title="خطا" subtitle="محصول مورد نظر یافت نشد" onClick={newestProducts.refetch} />;

  return (
    <section className="max-w-375 px-4 mx-auto my-10">
      <h1 className="text-zinc-800 text-3xl font-vazirBold">همه محصولات</h1>
      <p className="text-gray-500 text-sm mt-3">در میان تمام کالاهای فروشگاه جست‌وجو و فیلتر کنید.</p>

      {/* Wrapper */}
      <div className="flex flex-col lg:flex-row mt-8">
        <aside className="w-full lg:w-[20%] border border-gray-200 shadow-custom rounded-xl"></aside>

        <div className="w-full lg:w-[80%] p-6">
          {/* Header Section */}
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-sm font-vazirMedium">
              <span className="text-zinc-800">{newestProducts.data?.length}</span> محصول یافت شد
            </span>

            <div>
              <span className="text-zinc-700">جدیدترین</span>
            </div>
          </div>

          {/* Products Grid */}
          <Reveal duration={1000}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-10 ">
              {newestProducts.data?.map((item) => (
                <ProductCard key={item.id} {...item} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ProductsPage;
