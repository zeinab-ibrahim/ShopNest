import { Link, useNavigate } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useWishlist } from "../context/WishlistContext";
import useAuth from "../hooks/useAuth";

function Navbar({ cartCount = 0 }) {
  const { categories } = useProducts();
  const { wishlist } = useWishlist();

  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">
        <Link to="/home" className="navbar-brand fw-bold fs-3 text-warning">
          ShopNest
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbar">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/home">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/shop">
                Shop
              </Link>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              >
                Categories
              </a>

              <ul className="dropdown-menu">
                {categories
                  .filter((cat) => cat !== "All")
                  .map((category) => (
                    <li key={category}>
                      <Link
                        className="dropdown-item text-capitalize"
                        to={`/shop?category=${encodeURIComponent(category)}`}
                      >
                        {category}
                      </Link>
                    </li>
                  ))}
              </ul>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            {/* Wishlist */}
            <Link to="/favorites" className="btn btn-light position-relative">
              <i className="bi bi-heart"></i>

              {wishlist.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button className="btn btn-warning position-relative">
              <i className="bi bi-cart3"></i>

              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Logout */}
            <button className="btn btn-outline-danger" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-2"></i>
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
