import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import ProductCard from "./ProductCard";
import type { ProductsItem } from "../../types/types";

type SwiperSliderProps = {
  datas: ProductsItem[] | undefined;
};

function ProductSlider({ datas }: SwiperSliderProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);

  return (
    <Swiper
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
      }}
      className="mySwiper relative! py-10! min-h-142.75"
      breakpoints={{
        640: {
          slidesPerView: 2,
          spaceBetween: 10,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
      }}
    >
      {datas?.map((item) => (
        <SwiperSlide key={item.id}>
          <ProductCard {...item} />
        </SwiperSlide>
      ))}

      <div className="flex gap-x-2 mt-2">
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute flex right-2 -top-5 bottom-0 my-auto z-50 size-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:border-blue-700 hover:bg-blue-700 active:bg-blue-800 hover:text-white"
        >
          <FaChevronRight size={14} />
        </button>

        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute left-2 -top-5 bottom-0 my-auto z-50 flex size-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:border-blue-700 hover:bg-blue-700 active:bg-blue-800 hover:text-white"
        >
          <FaChevronLeft size={14} />
        </button>
      </div>
    </Swiper>
  );
}

export default ProductSlider;
