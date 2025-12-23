import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../../api/cartApi";
import { AuthContext } from "../../auth/AuthContext";
import "./Cart.css";

const Cart = () => {
  const { user, setCartCount } = useContext(AuthContext);
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingItems, setUpdatingItems] = useState({});

  // 🔹 Fetch cart
  useEffect(() => {
    if (!user?.userId) return;

    const fetchCart = async () => {
      try {
        const data = await getCart(user.userId);
        setCart(data);
        setCartCount(data.totalItems || 0);
      } catch (err) {
        console.error("FAILED TO LOAD CART", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [user, setCartCount]);

  // 🔹 Update quantity
  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;

    setUpdatingItems((prev) => ({ ...prev, [cartItemId]: true }));
    try {
      const updatedCart = await updateCartItem(cartItemId, newQuantity);
      setCart(updatedCart);
      setCartCount(updatedCart.totalItems || 0);
    } catch (err) {
      console.error("Failed to update quantity", err);
    } finally {
      setUpdatingItems((prev) => ({ ...prev, [cartItemId]: false }));
    }
  };

  // 🔹 Remove item
  const handleRemoveItem = async (cartItemId) => {
    setUpdatingItems((prev) => ({ ...prev, [cartItemId]: true }));
    try {
      await removeCartItem(cartItemId);
      const updatedCart = await getCart(user.userId);
      setCart(updatedCart);
      setCartCount(updatedCart.totalItems || 0);
    } catch (err) {
      console.error("Failed to remove item", err);
    } finally {
      setUpdatingItems((prev) => ({ ...prev, [cartItemId]: false }));
    }
  };

  // 🔹 Clear cart
  const handleClearCart = async () => {
    if (!window.confirm("Are you sure you want to clear your cart?")) return;

    setLoading(true);
    try {
      await clearCart(user.userId);
      setCart({ cartItems: [] });
      setCartCount(0);
    } catch (err) {
      console.error("Failed to clear cart", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Loading state
  if (loading) {
    return (
      <div className="cart-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading cart...</p>
        </div>
      </div>
    );
  }

  // 🛒 Empty cart
  if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <span className="empty-cart-icon">🛒</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet</p>
          <button onClick={() => navigate("/products")} className="shop-now-btn">
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1 className="cart-title">Shopping Cart</h1>
        <span className="cart-count">
          {cart.cartItems.length}{" "}
          {cart.cartItems.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="cart-content">
        <div className="cart-items-section">
          {cart.cartItems.map((item) => (
            <div key={item.cartItemId} className="cart-item">
              <div className="cart-item-image">
                <span className="item-image-placeholder">🛍️</span>
              </div>

              <div className="cart-item-details">
                <h3 className="item-name">{item.productName}</h3>
                <p className="item-price">
                  ₹ {(item.totalPrice ?? 0).toLocaleString()}
                </p>
                <p className="item-unit-price">
                  ₹ {((item.totalPrice ?? 0) / item.quantity).toLocaleString()} per item
                </p>
              </div>

              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      handleUpdateQuantity(item.cartItemId, item.quantity - 1)
                    }
                    className="quantity-btn"
                    disabled={item.quantity <= 1 || updatingItems[item.cartItemId]}
                  >
                    −
                  </button>

                  <span className="quantity-display">
                    {updatingItems[item.cartItemId] ? (
                      <span className="mini-spinner"></span>
                    ) : (
                      item.quantity
                    )}
                  </span>

                  <button
                    onClick={() =>
                      handleUpdateQuantity(item.cartItemId, item.quantity + 1)
                    }
                    className="quantity-btn"
                    disabled={updatingItems[item.cartItemId]}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => handleRemoveItem(item.cartItemId)}
                  className="remove-btn"
                  disabled={updatingItems[item.cartItemId]}
                >
                  {updatingItems[item.cartItemId] ? "Removing..." : "🗑️ Remove"}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary-section">
          <div className="cart-summary">
            <h3 className="summary-title">Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal ({cart.cartItems.length} items)</span>
              <span>₹ {(cart.totalPrice ?? 0).toLocaleString()}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span className="free-badge">FREE</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row summary-total">
              <span>Total</span>
              <span className="total-amount">
                ₹ {(cart.totalPrice ?? 0).toLocaleString()}
              </span>
            </div>

            <button className="checkout-btn" onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </button>

            <button onClick={handleClearCart} className="clear-cart-btn">
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
