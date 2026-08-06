import { VisaIcon, MastercardIcon, PayPalIcon, ApplePayIcon, GPayIcon } from './PaymentIcons.jsx'

const shopLinks = ['All Products', 'Electronics', 'Fashion', 'Shoes', 'Bags', 'Beauty']
const serviceLinks = ['Contact Us', 'Shipping & Delivery', 'Returns & Refunds', "FAQ's", 'Track Order']
const companyLinks = ['About Us', 'Careers', 'Blog', 'Terms & Conditions', 'Privacy Policy']
const helpLinks = ['Payment Methods', 'Size Guide', 'Returns', 'Support Center']
const socialIcons = ['facebook', 'twitter-x', 'instagram', 'youtube']

const linkColumns = [
  { title: 'Shop', links: shopLinks },
  { title: 'Customer Service', links: serviceLinks },
  { title: 'Company', links: companyLinks },
  { title: 'Help', links: helpLinks },
]

function Footer() {
  return (
    <footer className="sn-footer pt-5">
      <div className="container">
        <div className="row gy-4">
          {/* Brand */}
          <div className="col-12 col-sm-6 col-lg-3">
            <a href="/" className="d-flex align-items-center gap-2 fw-800 fs-5 text-white mb-3">
              <span className="sn-logo-icon">
                <i className="bi bi-bag-fill"></i>
              </span>
              ShopNest
            </a>
            <p className="small mb-3">Your one-stop destination for quality products at the best prices.</p>
            <p className="small mb-3">Shop more, save more.</p>
            <div className="d-flex">
              {socialIcons.map((icon) => (
                <a key={icon} href="/" className="sn-footer-social" aria-label={icon}>
                  <i className={`bi bi-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {linkColumns.map((column) => (
            <div className="col-6 col-sm-4 col-lg-auto" key={column.title}>
              <h6>{column.title}</h6>
              {column.links.map((link) => (
                <a key={link} href="/" className="sn-footer-link text-nowrap">
                  {link}
                </a>
              ))}
            </div>
          ))}

          {/* Newsletter */}
          <div className="col-12 col-lg-3">
            <h6>Subscribe to our newsletter</h6>
            <p className="small mb-3">Get the latest updates and offers.</p>
            <form className="d-flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                className="form-control sn-newsletter-input"
                placeholder="Enter your email"
                aria-label="Email address"
              />
              <button className="btn btn-gold sn-newsletter-btn" type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="sn-footer-bottom d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 py-4 mt-5">
          <p className="small mb-0">&copy; {new Date().getFullYear()} ShopNest. All rights reserved.</p>
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <VisaIcon />
            <MastercardIcon />
            <PayPalIcon />
            <ApplePayIcon />
            <GPayIcon />
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
