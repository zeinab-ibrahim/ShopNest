import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import StarRating from "../components/StarRating";
import { formatPrice } from "../utils/formatPrice";

export default function Favorites() {
  const { wishlist, toggleWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold mb-3">❤️ Your Wishlist is Empty</h2>

        <p className="text-muted">
          Save your favorite products and they'll appear here.
        </p>

        <Link to="/shop" className="btn btn-gold mt-3">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold">My Wishlist ❤️</h2>

          <p className="text-muted">{wishlist.length} Items Saved</p>
        </div>

        <Link to="/shop" className="btn btn-outline-dark">
          Continue Shopping
        </Link>
      </div>

      <div className="row g-4">
        {wishlist.map((product) => (
          <div className="col-lg-4 col-md-6" key={product.id}>
            <div className="card border-0 shadow-sm h-100">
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
                <small className="text-uppercase text-muted">
                  {product.category}
                </small>

                <h5 className="fw-bold mt-2">{product.title}</h5>

                <StarRating
                  rate={product.rating?.rate ?? 0}
                  count={product.rating?.count ?? 0}
                />

                <h4 className="text-warning fw-bold mt-3">
                  {formatPrice(product.price)}
                </h4>

                <div className="d-grid gap-2 mt-auto">
                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn-warning"
                  >
                    View Details
                  </Link>

                  <button
                    className="btn btn-outline-danger d-flex align-items-center justify-content-center gap-2"
                    onClick={() => toggleWishlist(product)}
                  >
                    <Trash2 size={18} />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
