import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import {
  VisaIcon,
  MastercardIcon,
  PayPalIcon,
  ApplePayIcon,
  GPayIcon,
} from "./PaymentIcons";

function Footer() {
  const { categories } = useProducts();

  return (
    <footer
      className="mt-5 text-light"
      style={{
        background: "#0f172a",
      }}
    >
      <div className="container py-5">
        <div className="row gy-5">
          {/* Logo */}

          <div className="col-lg-4">
            <h3 className="fw-bold text-warning mb-3">ShopNest</h3>

            <p className="text-light opacity-75">
              Shop the latest products with the best prices and fast delivery
              anywhere.
            </p>

            <div className="d-flex gap-3 mt-4">
              <a href="#">
                <i className="bi bi-facebook fs-5 text-white"></i>
              </a>

              <a href="#">
                <i className="bi bi-instagram fs-5 text-white"></i>
              </a>

              <a href="#">
                <i className="bi bi-twitter-x fs-5 text-white"></i>
              </a>

              <a href="#">
                <i className="bi bi-youtube fs-5 text-white"></i>
              </a>
            </div>
          </div>

          {/* Categories */}

          <div className="col-lg-4">
            <h5 className="mb-3">Categories</h5>

            <ul className="list-unstyled">
              {categories
                .filter((c) => c !== "All")
                .map((category) => (
                  <li key={category} className="mb-2">
                    <Link
                      className="text-decoration-none text-light opacity-75 text-capitalize"
                      to={`/shop?category=${encodeURIComponent(category)}`}
                    >
                      {category}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Newsletter */}

          <div className="col-lg-4">
            <h5 className="mb-3">Newsletter</h5>

            <p className="opacity-75">
              Subscribe to receive new offers and products.
            </p>

            <div className="input-group">
              <input
                type="email"
                className="form-control"
                placeholder="Email Address"
              />

              <button className="btn btn-warning">Subscribe</button>
            </div>

            <div className="d-flex gap-2 mt-4 flex-wrap">
              <VisaIcon />
              <MastercardIcon />
              <PayPalIcon />
              <ApplePayIcon />
              <GPayIcon />
            </div>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex justify-content-between flex-wrap">
          <span className="opacity-75">
            © {new Date().getFullYear()} ShopNest.
          </span>

          <span className="opacity-75">Built with React & FakeStore API</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
