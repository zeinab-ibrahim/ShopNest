import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { useProducts } from "../hooks/useProducts";

function FeatureStrip() {
  const { products } = useProducts();

  return (
    <section className="container my-5">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={2}
        loop={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        speed={3500}
        breakpoints={{
          576: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          992: {
            slidesPerView: 5,
          },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <Link
              to={`/product/${product.id}`}
              className="text-decoration-none text-dark"
            >
              <div
                className="card border-0 shadow-sm rounded-4 p-3 text-center h-100"
                style={{
                  cursor: "pointer",
                }}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="img-fluid mx-auto"
                  style={{
                    height: "120px",
                    objectFit: "contain",
                  }}
                />

                <h6 className="fw-bold mt-3">
                  {product.title.length > 35
                    ? product.title.substring(0, 35) + "..."
                    : product.title}
                </h6>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default FeatureStrip;
