import Hero from "../components/Hero.jsx";
import FeatureStrip from "../components/FeatureStrip.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { categories, bestSellingProducts } from "../data/homeData.js";

function Home() {
  return (
    <>
      {/* Mobile-only search bar, shown above the hero below lg breakpoint */}
      <div className="container d-lg-none mt-3">
        <div className="input-group sn-mobile-search-group">
          <span className="input-group-text bg-white border-end-0">
            <i className="bi bi-search text-muted"></i>
          </span>
          <input
            type="search"
            className="form-control border-start-0 sn-mobile-search"
            placeholder="Search products..."
            aria-label="Search products"
          />
        </div>
      </div>

      <Hero />
      <FeatureStrip />

      {/* Shop by Category */}
      <section className="container my-5">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h2 className="sn-section-title mb-0">Shop by Category</h2>
          <a href="/" className="sn-view-all">
            View all &rarr;
          </a>
        </div>
        <div className="row row-cols-4 row-cols-md-4 row-cols-lg-6 g-3 g-md-4">
          {categories.map((category) => (
            <div className="col" key={category.id}>
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="container my-5 pb-3">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h2 className="sn-section-title mb-0">Best Selling Products</h2>
          <a href="/" className="sn-view-all">
            View all &rarr;
          </a>
        </div>
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-6 g-3 g-md-4">
          {bestSellingProducts.map((product) => (
            <div className="col" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
