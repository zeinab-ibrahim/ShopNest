import { Link } from "react-router-dom";

export default function Favorites() {
  const favorites = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: 120,
      image: "https://picsum.photos/300/250?random=1",
    },
    {
      id: 2,
      title: "Smart Watch",
      price: 180,
      image: "https://picsum.photos/300/250?random=2",
    },
    {
      id: 3,
      title: "Gaming Mouse",
      price: 65,
      image: "https://picsum.photos/300/250?random=3",
    },
  ];

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold">My Wishlist ❤️</h2>
          <p className="text-muted">{favorites.length} Items Saved</p>
        </div>

        <Link to="/" className="btn btn-outline-dark">
          Continue Shopping
        </Link>
      </div>

      <div className="row g-4">
        {favorites.map((item) => (
          <div className="col-lg-4 col-md-6" key={item.id}>
            <div className="card border-0 shadow-sm h-100">
              <img
                src={item.image}
                className="card-img-top"
                alt={item.title}
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">
                <h5 className="fw-bold">{item.title}</h5>

                <div className="mb-2">⭐⭐⭐⭐⭐</div>

                <h4 className="text-warning fw-bold">${item.price}</h4>

                <div className="d-grid gap-2 mt-3">
                  <button className="btn btn-warning d-flex align-items-center justify-content-center">
                    <i className="bi bi-cart3 me-2"></i>
                    Add To Cart
                  </button>

                  <button className="btn btn-outline-danger d-flex align-items-center justify-content-center">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
