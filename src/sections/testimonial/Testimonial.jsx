import React from "react";
import Slider from "react-slick";
import { Star, Quote } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { testimonialsData } from "../../assets/data/data";
import quote from "../../assets/images/quote.png";

const Testimonial = () => {
  return (
    <div className="my-16 px-6 md:px-16 ">
      {/* Heading */}
      <div className="mb-10">
        <h2 className="text-2xl md:text-4xl font-semibold text-black">
          What Our Readers Say
        </h2>
        <p className="mt-3 text-gray-500">
          Discover what our community thinks about BookChimp and their reading
          experience.{" "}
        </p>
      </div>

      {/* Slider */}
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={20}
        slidesPerView={3}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        {testimonialsData.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="testimonial-card relative my-16 bg-white p-6 rounded-xl shadow-md min-h-64 ">
              <img
                className="w-12 opacity-50 absolute top-5 right-5"
                src={quote}
                alt="Quote"
              />
              <p className="mt-4 text-gray-600">{item.desc}</p>
              <div className="mt-4 flex justify-between items-center absolute bottom-4 left-6 right-6">
                <div className="flex items-center gap-4">
                  <img className="w-13 rounded-4xl" src={item.image} alt="" />
                  <h3 className="font-semibold">{item.name}</h3>
                </div>
                <div className="star flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      fill={star <= item.stars ? "#f59e0b" : "none"}
                      stroke="#f59e0b"
                    />
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Testimonial;
