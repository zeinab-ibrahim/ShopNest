import { useState } from 'react'

function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <div className="sn-product-card bg-white">
      <div className="sn-product-thumb">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button
          type="button"
          className={`sn-wishlist-btn${isWishlisted ? ' active' : ''}`}
          aria-label="Add to wishlist"
          onClick={() => setIsWishlisted((prev) => !prev)}
        >
          <i className={isWishlisted ? 'bi bi-heart-fill' : 'bi bi-heart'}></i>
        </button>
      </div>
      <div className="p-3">
        <p className="mb-1 fw-600 text-truncate">{product.name}</p>
        <div className="d-flex align-items-center justify-content-between">
          <span className="sn-price">${product.price.toFixed(2)}</span>
          <span className="sn-rating">
            <i className="bi bi-star-fill text-gold me-1"></i>
            {product.rating}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
