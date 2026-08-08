import { Link } from "react-router-dom";

const categoryIcons = {
  electronics: "bi-laptop",
  jewelery: "bi-gem",
  "men's clothing": "bi-person",
  "women's clothing": "bi-handbag",
};

export default function CategoryCard({ category }) {
  const icon = categoryIcons[category.name] || "bi-grid";

  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.name)}`}
      className="text-decoration-none"
    >
      <div
        className="card border-0 shadow-sm h-100 text-center p-4"
        style={{
          borderRadius: "18px",
          transition: ".3s",
          cursor: "pointer",
        }}
      >
        <div
          className="mx-auto mb-3 d-flex align-items-center justify-content-center"
          style={{
            width: "90px",
            height: "90px",
            borderRadius: "50%",
            background: "#fff7e8",
          }}
        >
          <i
            className={`bi ${icon}`}
            style={{
              fontSize: "42px",
              color: "#f6a821",
            }}
          ></i>
        </div>

        <h6 className="fw-bold text-capitalize">{category.name}</h6>

        <small className="text-muted">Browse Products</small>
      </div>
    </Link>
  );
}
