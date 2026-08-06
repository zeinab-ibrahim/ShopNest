function CategoryCard({ category }) {
  return (
    <a href="/" className="sn-category-card text-decoration-none text-dark d-block h-100">
      <div className="sn-category-thumb">
        <img src={category.image} alt={category.name} loading="lazy" />
      </div>
      <div className="p-3">
        <p className="mb-1 fw-600 text-truncate">{category.name}</p>
        <p className="small text-muted mb-0">{category.items} Items</p>
      </div>
    </a>
  )
}

export default CategoryCard