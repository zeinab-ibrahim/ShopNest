import { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';

/* Product listing page */
export default function ProductListing({ onAddToCart = () => {} }) {
  const {
    filteredProducts,
    categories,
    isLoading,
    error,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
  } = useProducts();

  /* Wishlist state */
  const [wishlistIds, setWishlistIds] = useState(() => new Set());

  function toggleWishlist(product) {
    setWishlistIds((prev) => {
      const next = new Set(prev);

      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }

      return next;
    });
  }

  const resultsLabel = useMemo(() => {
    const count = filteredProducts.length;
    return `Showing ${count} ${count === 1 ? 'result' : 'results'}`;
  }, [filteredProducts.length]);

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mb-4 gap-3">
        <div>
          <h1 className="fw-bold">All Products</h1>
          <p className="text-secondary mb-0">{resultsLabel}</p>
        </div>

        <div style={{ maxWidth: '320px', width: '100%' }}>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>
      </div>

      <div className="row g-4">
        {/* Filters */}
        <div className="col-lg-3">
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
          />
        </div>

        {/* Products */}
        <div className="col-lg-9">
          {/* Loading */}
          {isLoading && (
            <div className="row g-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="col-md-6 col-lg-4 col-xl-3">
                  <div
                    className="border rounded bg-light placeholder-glow"
                    style={{ height: '320px' }}
                  ></div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {!isLoading && error && (
            <div className="alert alert-danger text-center">
              <h5>Couldn't load products.</h5>
              <p className="mb-0">{error}</p>
            </div>
          )}

          {/* No products */}
          {!isLoading && !error && filteredProducts.length === 0 && (
            <div className="border rounded bg-white text-center p-5">
              <h5>No products match your search or filters.</h5>
              <p className="text-secondary mb-0">
                Try clearing the search bar or widening the price range.
              </p>
            </div>
          )}

          {/* Product grid */}
          {!isLoading && !error && filteredProducts.length > 0 && (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="col-md-6 col-lg-4 col-xl-3"
                >
                  <ProductCard
                    product={product}
                    isWishlisted={wishlistIds.has(product.id)}
                    onToggleWishlist={toggleWishlist}
                    onAddToCart={onAddToCart}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}