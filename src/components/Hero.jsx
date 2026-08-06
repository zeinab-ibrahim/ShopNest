import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";

function Hero({ product }) {
  const { toggleWishlist, isWishlisted } = useWishlist();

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
            New Arrival
          </span>

          <h1
            className="fw-bold mb-4"
            style={{
              fontSize: "3rem",
              lineHeight: 1.2,
            }}
          >
            {product.title}
          </h1>

          <p
            className="text-light opacity-75 mb-4"
            style={{
              lineHeight: 1.8,
            }}
          >
            {product.description.substring(0, 120)}...
          </p>

          <div className="d-flex align-items-center gap-4">
            <Link
              to={`/product/${product.id}`}
              className="btn btn-warning px-4 py-3 fw-semibold"
            >
              Shop Now
            </Link>

            <h3 className="text-warning fw-bold mb-0">${product.price}</h3>
          </div>
        </div>

        {/* Right */}

        <div className="col-lg-6 text-center p-5 position-relative">
          {/* Favorite Button */}

          <button
            className="btn btn-light position-absolute top-0 end-0 m-4 rounded-circle"
            onClick={() => toggleWishlist(product)}
          >
            <Heart
              size={25}
              fill={isWishlisted(product.id) ? "red" : "none"}
              color={isWishlisted(product.id) ? "red" : "black"}
            />
          </button>

          <img
            src={product.image}
            alt={product.title}
            className="img-fluid"
            style={{
              maxHeight: "380px",
              objectFit: "contain",
            }}
          />

          <div className="bg-white rounded-4 shadow p-3 mt-4 d-inline-block">
            <small className="text-muted d-block">Category</small>

            <h5 className="text-capitalize mb-0">{product.category}</h5>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
