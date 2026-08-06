import { Link } from "react-router-dom";
import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { useWishlist } from "../context/WishlistContext";

function Navbar({ cartCount = 0 }) {
  const [searchOpen, setSearchOpen] = useState(false);

  const { categories, searchTerm, setSearchTerm } = useProducts();

  const { wishlist } = useWishlist();

  return (
    <header className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">
        <Link to="/home" className="navbar-brand fw-bold fs-3 text-warning">
          ShopNest
        </Link>

        <button
          className="navbar-toggler"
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
            {searchOpen && (
              <input
                type="text"
                className="form-control"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: 220,
                }}
              />
            )}

            <button
              className="btn btn-light"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <i className="bi bi-search"></i>
            </button>

            {/* Wishlist */}

            <Link to="/favorites" className="btn btn-light position-relative">
              <i className="bi bi-heart"></i>

              {wishlist.length > 0 && (
                <span
                  className="
                  position-absolute 
                  top-0 
                  start-100 
                  translate-middle 
                  badge 
                  rounded-pill 
                  bg-danger"
                >
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}

            <button className="btn btn-warning position-relative">
              <i className="bi bi-cart3"></i>

              {cartCount > 0 && (
                <span
                  className="
                  position-absolute 
                  top-0 
                  start-100 
                  translate-middle 
                  badge 
                  rounded-pill 
                  bg-danger"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
