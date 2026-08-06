import { formatPrice } from "../utils/formatPrice";

const MIN_PRICE = 0;
const MAX_PRICE = 1000;

export default function FilterSidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
}) {
  const [min, max] = priceRange;

  return (
    <aside
      className="card shadow-sm border-0"
      style={{ border: "1px solid var(--color-border)" }}
    >
      <div className="card-body">
        {/* Categories */}
        <div className="mb-4">
          <h5 className="fw-bold mb-3">Categories</h5>

          <div className="d-grid gap-2">
            {categories.map((category) => {
              const isActive = category === selectedCategory;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`btn text-start text-capitalize ${
                    isActive ? "btn-warning" : "btn-outline-secondary"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price */}
        <div>
          <h5 className="fw-bold mb-3">Filter by Price</h5>

          <div className="d-flex justify-content-between text-secondary small mb-2">
            <span>{formatPrice(min)}</span>
            <span>{formatPrice(max)}</span>
          </div>

          {/* Min */}
          <input
            type="range"
            className="form-range mb-3"
            min={MIN_PRICE}
            max={MAX_PRICE}
            value={min}
            onChange={(e) => {
              const newMin = Math.min(Number(e.target.value), max);
              onPriceChange([newMin, max]);
            }}
          />

          {/* Max */}
          <input
            type="range"
            className="form-range"
            min={MIN_PRICE}
            max={MAX_PRICE}
            value={max}
            onChange={(e) => {
              const newMax = Math.max(Number(e.target.value), min);
              onPriceChange([min, newMax]);
            }}
          />
        </div>
      </div>
    </aside>
  );
}