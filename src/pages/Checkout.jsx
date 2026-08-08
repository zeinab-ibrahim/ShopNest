import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const [cartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const shipping = 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      navigate("/shop");
      return;
    }

    const order = {
      id: Date.now(),
      customer: formData,
      products: cartItems,
      subtotal,
      shipping,
      tax,
      total,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));
    localStorage.removeItem("cart");

    window.dispatchEvent(new Event("cartUpdated"));

    alert("Order placed successfully!");

    navigate("/home");
  };

  if (cartItems.length === 0) {
    return (
      <section className="container py-5 text-center">
        <h2 className="fw-bold">Your Cart is Empty</h2>

        <p className="text-muted">
          Add some products before going to checkout.
        </p>

        <button
          className="btn btn-warning px-4"
          onClick={() => navigate("/shop")}
        >
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="container py-5">
      <div className="mb-5">
        <h1 className="fw-bold">Checkout</h1>

        <p className="text-muted">
          Complete your information to place your order.
        </p>
      </div>

      <div className="row g-5">
        <div className="col-lg-7">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h4 className="fw-bold mb-4">Customer Information</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Address</label>

                <textarea
                  name="address"
                  className="form-control"
                  rows="3"
                  placeholder="Enter your address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">City</label>

                <input
                  type="text"
                  name="city"
                  className="form-control"
                  placeholder="Enter your city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="d-flex gap-3">
                <button
                  type="button"
                  className="btn btn-outline-dark px-4"
                  onClick={() => navigate("/cart")}
                >
                  ← Back to Cart
                </button>

                <button
                  type="submit"
                  className="btn btn-warning px-4 fw-semibold flex-grow-1"
                >
                  Place Order
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h4 className="fw-bold mb-4">Order Summary</h4>

            <div className="mb-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center gap-3 mb-3"
                >
                  <div
                    className="bg-light rounded-3 p-2"
                    style={{
                      width: "70px",
                      height: "70px",
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-100 h-100"
                      style={{
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  <div className="flex-grow-1">
                    <h6 className="fw-semibold mb-1">
                      {item.title.length > 35
                        ? item.title.substring(0, 35) + "..."
                        : item.title}
                    </h6>

                    <small className="text-muted">
                      Quantity: {item.quantity}
                    </small>
                  </div>

                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
              ))}
            </div>

            <hr />

            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Subtotal</span>

              <strong>${subtotal.toFixed(2)}</strong>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Shipping</span>

              <span className="text-success fw-semibold">Free</span>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Tax (8%)</span>

              <strong>${tax.toFixed(2)}</strong>
            </div>

            <hr />

            <div className="d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">Total</h5>

              <h4 className="text-warning fw-bold mb-0">${total.toFixed(2)}</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
