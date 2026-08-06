import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import { Star, Heart, ShoppingCart } from "lucide-react";

import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    async function getProduct() {
      try {
        const { data } = await axios.get(
          `https://fakestoreapi.com/products/${id}`,
        );

        setProduct(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-warning"></div>
      </div>
    );
  }

  return (
    <section className="container py-5">
      <div className="row g-5 align-items-center">
        {/* Image */}

        <div className="col-lg-6">
          <div className="bg-white rounded-4 shadow-sm p-5 text-center">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{
                maxHeight: "420px",
                objectFit: "contain",
              }}
            />
          </div>
        </div>

        {/* Info */}

        <div className="col-lg-6">
          <span className="badge bg-warning text-dark text-capitalize px-3 py-2">
            {product.category}
          </span>

          <h1 className="fw-bold my-4">{product.title}</h1>

          <div className="d-flex align-items-center gap-2 mb-4">
            <Star size={20} fill="#f6a821" stroke="#f6a821" />

            <strong>{product.rating.rate}</strong>

            <span className="text-muted">({product.rating.count} Reviews)</span>
          </div>

          <h2 className="text-warning fw-bold mb-4">${product.price}</h2>

          <p
            className="text-secondary"
            style={{
              lineHeight: "1.9",
            }}
          >
            {product.description}
          </p>

          <div className="d-flex gap-3 mt-5">
            <button className="btn btn-warning px-5">
              <ShoppingCart size={18} className="me-2" />
              Add To Cart
            </button>

            <button
              className="btn btn-outline-dark"
              onClick={() => toggleWishlist(product)}
            >
              <Heart
                size={18}
                fill={isWishlisted(product.id) ? "red" : "none"}
                color={isWishlisted(product.id) ? "red" : "black"}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
