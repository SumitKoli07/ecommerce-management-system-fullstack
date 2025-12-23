import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { getOrdersByUser } from "../../api/orderApi";
import { AuthContext } from "../../auth/AuthContext";
import "./Orders.css";

const Orders = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.userId) return;

    const fetchOrders = async () => {
      try {
        const data = await getOrdersByUser(user.userId);
        setOrders(data);
      } catch (err) {
        console.error("FAILED TO LOAD ORDERS", err);
        setError("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  const getStatusColor = (status) => {
    const statusMap = {
      PENDING: "#f59e0b",
      CONFIRMED: "#10b981",
      PROCESSING: "#3b82f6",
      SHIPPED: "#8b5cf6",
      DELIVERED: "#059669",
      CANCELLED: "#ef4444",
    };
    return statusMap[status] || "#718096";
  };

  if (loading) {
    return (
      <div className="orders-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-container">
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-container">
        <div className="empty-orders">
          <span className="empty-icon">📦</span>
          <h2>No orders found</h2>
          <p>You haven't placed any orders yet.</p>
          <button onClick={() => navigate("/products")} className="start-shopping-btn">
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <div className="orders-header">
        <div className="header-content">
          <h1 className="orders-title">My Orders</h1>
          <span className="orders-count">{orders.length} {orders.length === 1 ? 'Order' : 'Orders'}</span>
        </div>
        <button onClick={() => navigate("/products")} className="continue-shopping">
          Continue Shopping
        </button>
      </div>

      <div className="orders-list">
        {orders.map((order, index) => (
          <div
            key={order.orderId}
            className="order-card"
            onClick={() => navigate(`/orders/${order.orderId}`)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="order-card-header">
              <div className="order-id-section">
                <span className="order-label">Order ID</span>
                <span className="order-id">{order.orderId}</span>
              </div>
              <span 
                className="order-status-badge"
                style={{ backgroundColor: getStatusColor(order.orderStatus) }}
              >
                {order.orderStatus}
              </span>
            </div>

            <div className="order-card-body">
              <div className="order-info-grid">
                <div className="info-item">
                  <span className="info-icon">💳</span>
                  <div className="info-content">
                    <span className="info-label">Payment Method</span>
                    <span className="info-value">
                      {order.paymentMethod === "COD" && "Cash on Delivery"}
                      {order.paymentMethod === "CARD" && "Card Payment"}
                      {order.paymentMethod === "UPI" && "UPI Payment"}
                      {!["COD", "CARD", "UPI"].includes(order.paymentMethod) && order.paymentMethod}
                    </span>
                  </div>
                </div>

                <div className="info-item">
                  <span className="info-icon">📅</span>
                  <div className="info-content">
                    <span className="info-label">Order Date</span>
                    <span className="info-value">
                      {order.createdDate
                        ? new Date(order.createdDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="order-total-section">
                <span className="total-label">Total Amount</span>
                <span className="total-amount">₹ {(order.totalAmount ?? 0).toLocaleString()}</span>
              </div>
            </div>

            <div className="order-card-footer">
              <button className="view-details-btn">
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;