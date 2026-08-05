import heroImage from '../assets/hero.png'

function Hero() {
  return (
    <section className="container mt-4">
      <div className="sn-hero">
        <div className="sn-hero-row">
          <div className="sn-hero-content">
            <p className="sn-hero-eyebrow text-gold mb-2">NEW COLLECTION</p>
            <h1 className="sn-hero-title mb-3">Discover The Best Products</h1>
            <p className="sn-hero-discount-mobile d-md-none mb-3">
              <span className="d-block fw-800 text-gold">UP TO 40% OFF</span>
              <span className="d-block text-white-50">For All Items</span>
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button type="button" className="btn btn-gold px-4 py-2">
                Shop Now
              </button>
              <button type="button" className="btn btn-outline-light-navy px-4 py-2">
                Explore Deals
              </button>
            </div>
          </div>

          <div className="sn-hero-media">
            <img src={heroImage} alt="Living room armchair with plant" className="sn-hero-img" />
              <div className="sn-hero-badge d-none d-md-block position-absolute top-50 end-0 translate-middle-y me-4 me-md-5">              <p className="small text-muted mb-1">UP TO</p>
              <p className="fs-3 fw-800 text-gold mb-1">40%</p>
              <p className="small fw-600 mb-1">OFF</p>
              <p className="small text-muted mb-0">For All Items</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
