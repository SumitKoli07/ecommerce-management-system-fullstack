import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../auth/AuthContext";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="welcome-badge">
            <span className="badge-icon">👋</span>
            <span>Welcome back, {user?.username || 'User'}!</span>
          </div>
          
          <h1 className="hero-title">
            Discover Amazing Products
            <span className="title-gradient"> at Great Prices</span>
          </h1>
          
          <p className="hero-subtitle">
            Explore our curated collection of premium products. 
            Shop with confidence and enjoy seamless shopping experience.
          </p>
          
          <div className="hero-buttons">
            <button onClick={() => navigate("/products")} className="btn-primary">
              <span>Start Shopping</span>
              <span className="btn-arrow">→</span>
            </button>
            
            <button onClick={() => navigate("/cart")} className="btn-secondary">
              <span>View Cart</span>
              <span className="cart-icon">🛒</span>
            </button>
          </div>
        </div>
        
        <div className="hero-illustration">
          <div className="floating-card card-1">
            <span className="card-emoji">🛍️</span>
            <span className="card-text">Premium Products</span>
          </div>
          <div className="floating-card card-2">
            <span className="card-emoji">🚚</span>
            <span className="card-text">Fast Delivery</span>
          </div>
          <div className="floating-card card-3">
            <span className="card-emoji">💳</span>
            <span className="card-text">Secure Payment</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Shop With Us?</h2>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎁</div>
            <h3>Quality Products</h3>
            <p>Carefully curated selection of premium products for you</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Shipping</h3>
            <p>Quick delivery right to your doorstep, hassle-free</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Checkout</h3>
            <p>Shop with confidence using our encrypted payment system</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💯</div>
            <h3>Best Prices</h3>
            <p>Competitive pricing with amazing deals and offers</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Shopping?</h2>
          <p>Browse our collection and find what you love</p>
          <button onClick={() => navigate("/products")} className="cta-button">
            Explore Products
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;