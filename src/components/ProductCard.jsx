import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import { useWishlist } from "../context/WishlistContext";
import StarRating from "./StarRating";
import { formatPrice } from "../utils/formatPrice";

export default function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted } = useWishlist();

  return (
    <div className="card border-0 shadow-sm h-100 position-relative">
      {/* Favorite Button */}
      <button
        className="btn btn-light position-absolute top-0 end-0 m-3 rounded-circle"
        onClick={() => toggleWishlist(product)}
      >
        <Heart
          size={22}
          fill={isWishlisted(product.id) ? "red" : "none"}
          color={isWishlisted(product.id) ? "red" : "black"}
        />
      </button>

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.title}
        className="card-img-top p-4"
        style={{
          height: "250px",
          objectFit: "contain",
        }}
      />

      <div className="card-body d-flex flex-column">
        <small className="text-uppercase text-muted">{product.category}</small>

        <h5 className="fw-bold mt-2">{product.title}</h5>

        <StarRating
          rate={product.rating?.rate ?? 0}
          count={product.rating?.count ?? 0}
        />

        <h4 className="text-warning fw-bold mt-3">
          {formatPrice(product.price)}
        </h4>

        <div className="d-grid gap-2 mt-auto">
          <Link to={`/product/${product.id}`} className="btn btn-warning">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
