import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="position-relative w-100">
      {/* Search Icon */}
      <Search
        size={18}
        className="position-absolute text-secondary"
        style={{
          left: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none",
        }}
      />

      <input
        type="text"
        className="form-control"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          paddingLeft: "40px",
          paddingRight: "40px",
          borderColor: "var(--color-border)",
        }}
      />

      {value && (
        <button
          type="button"
          className="btn border-0 bg-transparent position-absolute p-0"
          onClick={() => onChange("")}
          aria-label="Clear search"
          style={{
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
          }}
        >
          <X size={16} className="text-secondary" />
        </button>
      )}
    </div>
  );
}