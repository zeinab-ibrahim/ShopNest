import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import StarRating from "./StarRating";
import { formatPrice } from "../utils/formatPrice";

export default function ProductCard({
  product,
  isWishlisted = false,
  onToggleWishlist = () => {},
//   onAddToCart = () => {},
}) {
  const { id, title, price, image, category, rating } = product;

  return (
    <div
      className="card h-100 shadow-sm position-relative border-0"
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "16px",
      }}
    >
      {/* Wishlist */}
      <button
        type="button"
        onClick={() => onToggleWishlist(product)}
        aria-label={
          isWishlisted
            ? "Remove from wishlist"
            : "Add to wishlist"
        }
        className="btn btn-light rounded-circle position-absolute"
        style={{
          top: "15px",
          right: "15px",
          width: "36px",
          height: "36px",
          zIndex: 10,
        }}
      >
        <Heart
          size={16}
          strokeWidth={2}
          color={isWishlisted ? "#dc3545" : "#6c757d"}
          fill={isWishlisted ? "#dc3545" : "none"}
        />
      </button>

      {/* Image */}
      <div
        className="d-flex justify-content-center align-items-center p-3"
        style={{
          height: "220px",
          background: "#f8f9fa",
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
        }}
      >
        <img
          src={image}
          alt={title}
          className="img-fluid"
          style={{
            maxHeight: "170px",
            objectFit: "contain",
          }}
        />
      </div>

      <div className="card-body d-flex flex-column">
        {/* Category */}
        <small className="text-uppercase text-muted">
          {category}
        </small>

        {/* Title */}
        <h6
          className="fw-semibold mt-2"
          style={{
            minHeight: "48px",
            color: "var(--color-text)",
          }}
        >
          {title}
        </h6>

        {/* Rating */}
        <div className="mb-3">
          <StarRating
            rate={rating?.rate ?? 0}
            count={rating?.count ?? 0}
          />
        </div>

        {/* Price */}
        <h5
          className="fw-bold"
          style={{ color: "var(--color-text)" }}
        >
          {formatPrice(price)}
        </h5>

        {/* Button */}
        <Link
          to={`/product/${id}`}
          className="btn mt-auto"
          style={{
            backgroundColor: "var(--color-gold)",
            color: "var(--color-navy)",
            fontWeight: "600",
          }}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}