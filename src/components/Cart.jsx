
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  // Save cart to localStorage
  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Update cart counter in Navbar
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updatedCart);
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );

    updateCart(updatedCart);
  };

  // Remove product
  const removeItem = (id) => {
    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    );

    updateCart(updatedCart);
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  // Shipping
  const shipping = 0;

  // Tax
  const tax = subtotal * 0.08;

  // Total
  const total = subtotal + shipping + tax;

  // Number of products
  const itemsCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <section className="cart-section py-5">
      <div className="container">
        {/* ================= CART HEADER ================= */}
        <div className="mb-4">
          <h2 className="cart-title">
            Your Cart ({itemsCount})
          </h2>

          <p className="cart-subtitle mb-0">
            Review your items and proceed to checkout
          </p>
        </div>

        <div className="row g-4">
          {/* ================= CART PRODUCTS ================= */}
          <div className="col-lg-8">
            <div className="cart-products-box">
              {/* Table Header */}
              <div className="cart-table-header row align-items-center px-4 py-3">
                <div className="col-md-5">
                  Product
                </div>

                <div className="col-md-2">
                  Price
                </div>

                <div className="col-md-2">
                  Quantity
                </div>

                <div className="col-md-2 text-end">
                  Total
                </div>

                <div className="col-md-1"></div>
              </div>

              {/* Products */}
              {cartItems.length === 0 ? (
                <div className="text-center py-5">
                  <h4>Your cart is empty</h4>

                  <p>
                    Add some products to your cart.
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="cart-product row align-items-center px-4 py-3"
                  >
                    {/* Product */}
                    <div className="col-md-5 d-flex align-items-center gap-3">
                      <div className="product-image-box">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="product-image"
                        />
                      </div>

                      <div>
                        <h5 className="product-title">
                          {item.title}
                        </h5>

                        <p className="product-details mb-0">
                          {item.details ||
                            item.category}
                        </p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-md-2">
                      <span className="product-price">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity */}
                    <div className="col-md-2">
                      <div className="quantity-box">
                        <button
                          type="button"
                          className="quantity-btn"
                          onClick={() =>
                            decreaseQuantity(
                              item.id
                            )
                          }
                        >
                          −
                        </button>

                        <span className="quantity-number">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          className="quantity-btn"
                          onClick={() =>
                            increaseQuantity(
                              item.id
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="col-md-2 text-end">
                      <span className="item-total">
                        $
                        {(
                          item.price *
                          item.quantity
                        ).toFixed(2)}
                      </span>
                    </div>

                    {/* Delete */}
                    <div className="col-md-1 text-end">
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() =>
                          removeItem(item.id)
                        }
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* ================= ORDER SUMMARY ================= */}
          <div className="col-lg-4">
            <div className="order-summary">
              <h4 className="order-summary-title">
                Order Summary
              </h4>

              {/* Subtotal */}
              <div className="summary-row">
                <span className="summary-label">
                  Subtotal
                </span>

                <span className="summary-value">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              {/* Shipping */}
              <div className="summary-row">
                <span className="summary-label">
                  Shipping
                </span>

                <span className="free-shipping">
                  Free
                </span>
              </div>

              {/* Tax */}
              <div className="summary-row">
                <span className="summary-label">
                  Tax (8%)
                </span>

                <span className="summary-value">
                  ${tax.toFixed(2)}
                </span>
              </div>

              <hr />

              {/* Total */}
              <div className="total-row">
                <span>Total</span>

                <strong>
                  ${total.toFixed(2)}
                </strong>
              </div>

              {/* Continue Shopping */}
              <button
                type="button"
                className="continue-button"
                onClick={() => navigate("/shop")}
              >
                ← Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;

