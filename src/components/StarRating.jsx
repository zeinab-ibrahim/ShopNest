import { Star } from "lucide-react";

export default function StarRating({ rate = 0, count = 0 }) {
  const rounded = Math.round(rate);

  return (
    <div className="d-flex align-items-center gap-1">
      <div className="d-flex align-items-center">
        {[1, 2, 3, 4, 5].map((starIndex) => (
          <Star
            key={starIndex}
            size={14}
            strokeWidth={0}
            fill={starIndex <= rounded ? "var(--color-star)" : "#e2e8f0"}
          />
        ))}
      </div>

      <span
        className="small text-secondary"
        style={{ fontSize: "0.8rem" }}
      >
        {rate.toFixed(1)}{" "}
        <span className="text-muted">({count})</span>
      </span>
    </div>
  );
}