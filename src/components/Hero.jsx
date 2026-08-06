import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useWishlist } from "../context/WishlistContext";

function Hero({ products }) {
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    if (!products?.length) return;

    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % products.length);
        setFade(true);
      }, 400);
    }, 3500);

    return () => clearInterval(interval);
  }, [products]);

  const product = products?.[currentIndex];

  if (!product) return null;

  return (
    <section className="container py-5">
      <div
        className="row align-items-center rounded-4 overflow-hidden"
        style={{
          background: "#0f172a",
          minHeight: "500px",
        }}
      >
        {/* Left */}
        <div className="col-lg-6 p-5 text-white">
          <span className="badge bg-warning text-dark px-3 py-2 mb-4">
            Premium Shopping
          </span>

          <h1
            className="fw-bold mb-4"
            style={{
              fontSize: "3.3rem",
              lineHeight: 1.2,
            }}
          >
            Discover Your Next
            <br />
            Favorite Product
          </h1>

          <p
            className="text-light opacity-75 mb-5"
            style={{
              lineHeight: 1.9,
              maxWidth: "520px",
            }}
          >
            Explore thousands of premium products in fashion, electronics,
            jewelry and more. Enjoy a modern shopping experience with fast
            delivery, trusted quality and the best offers—all in one place.
          </p>

          <div className="d-flex flex-wrap gap-3">
            <Link to="/shop" className="btn btn-warning px-5 py-3 fw-semibold">
              Shop Now
            </Link>

            <Link to="/favorites" className="btn btn-outline-light px-5 py-3">
              My Wishlist
            </Link>
          </div>
        </div>

        {/* Right */}
        <div className="col-lg-6 text-center p-5 position-relative">
          <Link to={`/product/${product.id}`}>
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{
                maxHeight: "380px",
                objectFit: "contain",
                cursor: "pointer",

                transition: "all .8s ease",

                opacity: fade ? 1 : 0,

                transform: fade
                  ? "translateX(0px) scale(1)"
                  : "translateX(40px) scale(.95)",
              }}
            />
          </Link>

          <div className="bg-white rounded-4 shadow p-3 mt-4 d-inline-block">
            <small className="text-muted d-block">Featured Collection</small>

            <h5 className="text-capitalize mb-0">{product.category}</h5>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
