import { Link } from 'react-router-dom'
import { useState } from 'react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/' },
  { label: 'Categories', to: '/' },
  { label: 'Deals', to: '/' },
  { label: 'About Us', to: '/' },
]

function Navbar({ cartCount = 0 }) {
  const [searchOpen, setSearchOpen] = useState(false)
  return (
    <header className="sn-navbar bg-white sticky-top">
      <nav className="navbar navbar-expand-lg py-3">
        <div className="container">
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2 fw-800 fs-4">
            <span className="sn-logo-icon">
              <i className="bi bi-bag-fill"></i>
            </span>
            ShopNest
          </Link>

          {/* Mobile-only: wishlist + cart stay visible next to the hamburger toggle */}
          <div className="d-flex align-items-center gap-1">
            <button className="sn-icon-btn d-lg-none" type="button" aria-label="Wishlist">
              <i className="bi bi-heart"></i>
            </button>

            <button className="sn-icon-btn d-lg-none" type="button" aria-label="Cart">
              <i className="bi bi-bag"></i>
              {cartCount > 0 && <span className="sn-icon-badge">{cartCount}</span>}
            </button>


            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#snNavbarContent"
              aria-controls="snNavbarContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          <div className="collapse navbar-collapse" id="snNavbarContent">
            <ul className="navbar-nav mx-auto my-3 my-lg-0">
              {navLinks.map((link) => (
                <li className="nav-item" key={link.label}>
                  <Link
                    to={link.to}
                      className="nav-link sn-nav-link"         
                    >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center gap-2">
              {searchOpen ? (
                <div className="sn-desktop-search d-none d-lg-flex">
                  <i className="bi bi-search"></i>

                  <input
                    type="text"
                    placeholder="Search products..."
                    autoFocus
                  />

                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label="Close search"
                  >
                    <i className="bi bi-x"></i>
                  </button>
                </div>
              ) : (
                <button
                  className="sn-icon-btn d-none d-lg-inline-flex"
                  type="button"
                  aria-label="Search"
                  onClick={() => setSearchOpen(true)}
                  >
                 <i className="bi bi-search"></i>
                </button>
                )}

              <button
                className="sn-icon-btn d-none d-lg-inline-flex"
                type="button"
                aria-label="Wishlist"
              >
                <i className="bi bi-heart"></i>
              </button>

              <button
                className="sn-icon-btn d-none d-lg-inline-flex"
                type="button"
                aria-label="Cart"
              >
                <i className="bi bi-bag"></i>
                {cartCount > 0 && <span className="sn-icon-badge">{cartCount}</span>}
              </button>

            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar