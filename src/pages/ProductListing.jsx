import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";

export default function ProductListing() {
  const [searchParams] = useSearchParams();

  const categoryFromUrl = searchParams.get("category");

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

  const [wishlistIds, setWishlistIds] = useState(new Set());

  useEffect(() => {
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    } else {
      setSelectedCategory("All");
    }
  }, [categoryFromUrl]);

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
    return `${filteredProducts.length} Products Found`;
  }, [filteredProducts]);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold">Shop</h2>

          <p className="text-muted mb-0">{resultsLabel}</p>
        </div>

        <div style={{ width: 350 }}>
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>
      </div>

      <div className="row">
        <div className="col-lg-3 mb-4">
          <FilterSidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
          />
        </div>

        <div className="col-lg-9">
          {isLoading && (
            <div className="text-center py-5">
              <div className="spinner-border text-warning"></div>
            </div>
          )}

          {error && <div className="alert alert-danger">{error}</div>}

          {!isLoading && !error && (
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div className="col-md-6 col-lg-4 col-xl-4" key={product.id}>
                  <ProductCard
                    product={product}
                    isWishlisted={wishlistIds.has(product.id)}
                    onToggleWishlist={toggleWishlist}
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
