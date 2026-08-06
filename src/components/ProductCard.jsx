import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import StarRating from "./StarRating";
import { formatPrice } from "../utils/formatPrice";

export default function ProductCard({
  product,
  isWishlisted = false,
  onToggleWishlist = () => {},
}) {
  const { id, title, price, image, category, rating } = product;

  return (
    <div className="sn-product-card bg-white">
      <div className="sn-product-thumb">
        <img src={image} alt={title} loading="lazy" />

        <button
          type="button"
          className={`sn-wishlist-btn${isWishlisted ? " active" : ""}`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => onToggleWishlist(product)}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="p-3 d-flex flex-column h-100">
        <small className="text-uppercase text-muted">{category}</small>

        <p className="mb-2 fw-600 text-clamp-2">{title}</p>

        <StarRating rate={rating?.rate ?? 0} count={rating?.count ?? 0} />

        <h5 className="sn-price mt-2">{formatPrice(price)}</h5>

        <Link to={`/product/${id}`} className="btn btn-gold mt-auto">
          View Details
        </Link>
      </div>
    </div>
  );
}
