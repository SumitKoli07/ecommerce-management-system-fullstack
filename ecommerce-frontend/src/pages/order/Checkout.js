import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../../api/orderApi";
import { AuthContext } from "../../auth/AuthContext";
import "./Checkout.css";

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    paymentMethod: "COD",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!user?.userId) {
      alert("Please login again");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const order = await placeOrder(user.userId, form);
      alert("Order placed successfully!");
      navigate(`/orders/${order.orderId}`);
    } catch (err) {
      console.error("ORDER ERROR:", err);
      setError("Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <button onClick={() => navigate("/cart")} className="back-to-cart">
          ← Back to Cart
        </button>
        <h1 className="checkout-title">Checkout</h1>
        <p className="checkout-subtitle">Complete your order details</p>
      </div>

      <div className="checkout-content">
        {/* Main Form Section */}
        <div className="checkout-form-section">
          {error && (
            <div className="error-alert">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handlePlaceOrder} className="checkout-form">
            {/* Contact Information */}
            <div className="form-section">
              <h3 className="section-title">
                <span className="section-icon">👤</span>
                Contact Information
              </h3>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                    className="form-input"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phoneNumber" className="form-label">
                    Phone Number *
                  </label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    required
                    className="form-input"
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="form-section">
              <h3 className="section-title">
                <span className="section-icon">📍</span>
                Shipping Address
              </h3>

              <div className="form-group">
                <label htmlFor="addressLine1" className="form-label">
                  Address Line 1 *
                </label>
                <input
                  id="addressLine1"
                  name="addressLine1"
                  type="text"
                  placeholder="Street address, P.O. box"
                  value={form.addressLine1}
                  onChange={handleChange}
                  required
                  className="form-input"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="addressLine2" className="form-label">
                  Address Line 2
                </label>
                <input
                  id="addressLine2"
                  name="addressLine2"
                  type="text"
                  placeholder="Apartment, suite, unit (optional)"
                  value={form.addressLine2}
                  onChange={handleChange}
                  className="form-input"
                  disabled={loading}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city" className="form-label">
                    City *
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className="form-input"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="state" className="form-label">
                    State *
                  </label>
                  <input
                    id="state"
                    name="state"
                    type="text"
                    placeholder="State"
                    value={form.state}
                    onChange={handleChange}
                    required
                    className="form-input"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pincode" className="form-label">
                    Pincode *
                  </label>
                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    placeholder="Pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    required
                    className="form-input"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="country" className="form-label">
                    Country
                  </label>
                  <input
                    id="country"
                    name="country"
                    type="text"
                    value={form.country}
                    readOnly
                    className="form-input readonly"
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="form-section">
              <h3 className="section-title">
                <span className="section-icon">💳</span>
                Payment Method
              </h3>

              <div className="payment-options">
                <label className={`payment-option ${form.paymentMethod === 'COD' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="COD"
                    checked={form.paymentMethod === 'COD'}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <div className="payment-content">
                    <span className="payment-icon">💵</span>
                    <div className="payment-info">
                      <span className="payment-name">Cash on Delivery</span>
                      <span className="payment-desc">Pay when you receive</span>
                    </div>
                  </div>
                  <span className="payment-check">✓</span>
                </label>

                <label className={`payment-option ${form.paymentMethod === 'CARD' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="CARD"
                    checked={form.paymentMethod === 'CARD'}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <div className="payment-content">
                    <span className="payment-icon">💳</span>
                    <div className="payment-info">
                      <span className="payment-name">Card Payment</span>
                      <span className="payment-desc">Credit or Debit card</span>
                    </div>
                  </div>
                  <span className="payment-check">✓</span>
                </label>

                <label className={`payment-option ${form.paymentMethod === 'UPI' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    checked={form.paymentMethod === 'UPI'}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <div className="payment-content">
                    <span className="payment-icon">📱</span>
                    <div className="payment-info">
                      <span className="payment-name">UPI Payment</span>
                      <span className="payment-desc">Google Pay, PhonePe, etc.</span>
                    </div>
                  </div>
                  <span className="payment-check">✓</span>
                </label>
              </div>
            </div>

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="btn-spinner"></span>
                  Placing Order...
                </>
              ) : (
                <>
                  🛒 Place Order
                </>
              )}
            </button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="order-summary-sidebar">
          <div className="summary-card">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-note">
              <span className="note-icon">ℹ️</span>
              <p>Your order details will be confirmed after placing the order</p>
            </div>
            <div className="security-badges">
              <div className="security-badge">
                <span className="badge-icon">🔒</span>
                <span>Secure Checkout</span>
              </div>
              <div className="security-badge">
                <span className="badge-icon">✓</span>
                <span>Safe Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;