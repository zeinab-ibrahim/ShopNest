import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import { useProducts } from "../hooks/useProducts";
import { useWishlist } from "../context/WishlistContext";
import useAuth from "../hooks/useAuth";

function Navbar() {
  const { categories } = useProducts();
  const { wishlist } = useWishlist();
  const { logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [cartCount, setCartCount] = useState(0);

  const updateCartCount = () => {
    try {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      const totalQuantity = cart.reduce(
        (total, item) => total + Number(item.quantity || 1),
        0,
      );

      setCartCount(totalQuantity);
    } catch (error) {
      console.error("Cart error:", error);
      setCartCount(0);
    }
  };

  useEffect(() => {
    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg fixed-top bg-white shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/home">
            ShopNest
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbar"
            aria-controls="navbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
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
                  aria-expanded="false"
                  onClick={(e) => e.preventDefault()}
                >
                  Categories
                </a>

                <ul className="dropdown-menu">
                  {categories
                    .filter((category) => category !== "All")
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
              <Link to="/favorites" className="btn btn-light position-relative">
                <i className="bi bi-heart"></i>

                {wishlist.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link to="/cart" className="btn btn-warning position-relative">
                <i className="bi bi-cart3"></i>

                {cartCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cartCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-2"></i>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
