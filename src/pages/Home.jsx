import Hero from "../components/Hero";
import FeatureStrip from "../components/FeatureStrip";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";

function Home() {
  const { products, categories, isLoading, error } = useProducts();

  if (isLoading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-warning"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <>
      {/* Hero */}
      <Hero products={products} />

      {/* Products Slider */}
      <FeatureStrip />

      {/* Categories */}
      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Shop by Category</h2>
        </div>

        <div className="row g-4">
          {categories
            .filter((cat) => cat !== "All")
            .map((category) => (
              <div className="col-6 col-md-3" key={category}>
                {" "}
                <CategoryCard
                  category={{
                    name: category,
                  }}
                />
              </div>
            ))}
        </div>
      </section>

      {/* Best Selling */}
      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Best Selling Products</h2>
        </div>

        <div className="row g-4">
          {products.slice(0, 8).map((product) => (
            <div className="col-md-6 col-lg-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
