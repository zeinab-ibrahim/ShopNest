function FeatureStrip() {
  const features = [
    {
      icon: "bi-truck",
      title: "Free Shipping",
      subtitle: "On orders over $99",
    },
    {
      icon: "bi-arrow-repeat",
      title: "Easy Returns",
      subtitle: "30 Days Return",
    },
    {
      icon: "bi-shield-check",
      title: "Secure Payment",
      subtitle: "100% Protected",
    },
    {
      icon: "bi-headset",
      title: "24/7 Support",
      subtitle: "Dedicated Support",
    },
  ];

  return (
    <section className="container my-5">
      <div className="row g-4">
        {features.map((item, index) => (
          <div className="col-lg-3 col-md-6" key={index}>
            <div
              className="bg-white shadow-sm rounded-4 p-4 h-100 text-center"
              style={{
                transition: ".3s",
              }}
            >
              <div
                className="mx-auto mb-3 d-flex justify-content-center align-items-center"
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  background: "#fff7e8",
                }}
              >
                <i
                  className={`bi ${item.icon}`}
                  style={{
                    fontSize: "30px",
                    color: "#f6a821",
                  }}
                ></i>
              </div>

              <h5 className="fw-bold">{item.title}</h5>

              <p className="text-muted mb-0">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeatureStrip;
