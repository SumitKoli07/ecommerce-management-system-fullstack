import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrderById, cancelOrder } from "../../api/orderApi";
import "./OrderDetails.css";

const OrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await getOrderById(orderId);
        setOrder(data);
      } catch (err) {
        setError("Failed to load order details");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const handleCancelOrder = async () => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    setCancelling(true);
    try {
      await cancelOrder(order.orderId);
      const updated = await getOrderById(order.orderId);
      setOrder(updated);
      alert("Order cancelled successfully");
    } catch (err) {
      alert("Failed to cancel order");
    } finally {
      setCancelling(false);
    }
  };

  const getStatusColor = (status) => {
    const statusMap = {
      CREATED: "#3b82f6",
      PENDING: "#f59e0b",
      CONFIRMED: "#10b981",
      PROCESSING: "#3b82f6",
      SHIPPED: "#8b5cf6",
      DELIVERED: "#059669",
      CANCELLED: "#ef4444",
    };
    return statusMap[status] || "#718096";
  };

  const getPaymentStatusColor = (status) => {
    const statusMap = {
      PENDING: "#f59e0b",
      PAID: "#10b981",
      FAILED: "#ef4444",
      REFUNDED: "#6366f1",
    };
    return statusMap[status] || "#718096";
  };

  if (loading) {
    return (
      <div className="order-details-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-details-container">
        <div className="error-state">
          <span className="error-icon">⚠️</span>
          <h2>Oops! Something went wrong</h2>
          <p>{error}</p>
          <button onClick={() => navigate("/orders")} className="error-btn">
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  if (!order) return null;

  const canCancel = order.orderStatus === "CREATED";
  const isCancelled = order.orderStatus === "CANCELLED";

  return (
    <div className="order-details-container">
      {/* Header with Back Button */}
      <div className="order-details-header">
        <button onClick={() => navigate("/orders")} className="back-to-orders">
          ← Back to Orders
        </button>
        <h1 className="page-title">Order Details</h1>
      </div>

      <div className="order-content">
        {/* Order Information Card */}
        <div className="order-info-section">
          <div className="order-info-card">
            <div className="card-header">
              <h2 className="section-title">Order Information</h2>
              {isCancelled && (
                <span className="cancelled-badge">
                  ❌ Cancelled
                </span>
              )}
            </div>
            
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Order ID</span>
                <span className="info-value">{order.orderId}</span>
              </div>

              <div className="info-item">
                <span className="info-label">Order Status</span>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(order.orderStatus) }}
                >
                  {order.orderStatus}
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Payment Method</span>
                <span className="info-value payment-method">
                  {order.paymentMethod === "COD" && "💵 Cash on Delivery"}
                  {order.paymentMethod === "CARD" && "💳 Card Payment"}
                  {order.paymentMethod === "UPI" && "📱 UPI Payment"}
                  {!["COD", "CARD", "UPI"].includes(order.paymentMethod) && order.paymentMethod}
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Payment Status</span>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getPaymentStatusColor(order.paymentStatus) }}
                >
                  {order.paymentStatus}
                </span>
              </div>

              {order.createdDate && (
                <div className="info-item">
                  <span className="info-label">Order Date</span>
                  <span className="info-value">
                    {new Date(order.createdDate).toLocaleString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              )}

              <div className="info-item">
                <span className="info-label">Total Amount</span>
                <span className="info-value total-amount">
                  ₹ {(order.totalAmount ?? 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Order Items Card */}
          <div className="order-items-card">
            <h2 className="section-title">
              <span className="title-icon">📦</span>
              Order Items ({order.items?.length || 0})
            </h2>

            {order.items && order.items.length > 0 ? (
              <div className="items-list">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <div className="item-image-placeholder">
                      <span className="item-icon">🛍️</span>
                    </div>
                    
                    <div className="item-details">
                      <h4 className="item-name">{item.productName}</h4>
                      <p className="item-quantity">Quantity: {item.quantity}</p>
                      <p className="item-unit-price">
                        ₹ {((item.totalPrice ?? 0) / item.quantity).toLocaleString()} per item
                      </p>
                    </div>

                    <div className="item-price">
                      <span className="price-value">
                        ₹ {(item.totalPrice ?? 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-items">
                <span className="empty-icon">📭</span>
                <p>No items found</p>
              </div>
            )}
          </div>

          {/* Cancel Order Section */}
          {canCancel && (
            <div className="cancel-order-section">
              <div className="cancel-info">
                <span className="cancel-icon">ℹ️</span>
                <div className="cancel-text">
                  <h4>Need to cancel?</h4>
                  <p>You can cancel this order as it hasn't been processed yet.</p>
                </div>
              </div>
              <button
                onClick={handleCancelOrder}
                disabled={cancelling}
                className="cancel-order-btn"
              >
                {cancelling ? (
                  <>
                    <span className="btn-spinner"></span>
                    Cancelling...
                  </>
                ) : (
                  <>
                    ❌ Cancel Order
                  </>
                )}
              </button>
            </div>
          )}

          {!canCancel && !isCancelled && (
            <div className="no-cancel-message">
              <span className="info-icon">ℹ️</span>
              <p>This order can no longer be cancelled as it's being processed.</p>
            </div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div className="order-summary-sidebar">
          <div className="summary-card">
            <h3 className="summary-title">Order Summary</h3>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹ {(order.totalAmount ?? 0).toLocaleString()}</span>
              </div>
              
              <div className="summary-row">
                <span>Shipping</span>
                <span className="free-badge">FREE</span>
              </div>
              
              <div className="summary-divider"></div>
              
              <div className="summary-row summary-total">
                <span>Total</span>
                <span className="total-value">₹ {(order.totalAmount ?? 0).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button 
              onClick={() => navigate("/products")} 
              className="continue-shopping-btn"
            >
              Continue Shopping
            </button>
            
            <button 
              onClick={() => window.print()} 
              className="print-order-btn"
            >
              🖨️ Print Order
            </button>
          </div>

          <div className="help-section">
            <h4 className="help-title">Need Help?</h4>
            <p className="help-text">
              Contact our support team if you have any questions about your order.
            </p>
            <div className="help-contacts">
              <div className="help-item">
                <span className="help-icon">📧</span>
                <span>support@ecommerce.com</span>
              </div>
              <div className="help-item">
                <span className="help-icon">📞</span>
                <span>1800-123-4567</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;