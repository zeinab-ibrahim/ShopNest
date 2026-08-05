import { features } from '../data/homeData.js'

function FeatureStrip() {
  return (
    <section className="container my-5 d-none d-lg-block">
      <div className="row gy-4">
        {features.map((feature) => (
          <div className="col-6 col-md-3" key={feature.id}>
            <div className="d-flex align-items-center gap-3">
              <span className="sn-feature-icon">
                <i className={`bi ${feature.icon}`}></i>
              </span>
              <div>
                <p className="mb-0 fw-600">{feature.title}</p>
                <p className="mb-0 small text-muted">{feature.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeatureStrip
