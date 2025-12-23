import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { getProductById } from "../../api/productApi";
import { addToCart } from "../../api/cartApi";
import { AuthContext } from "../../auth/AuthContext";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  console.log("DECODED JWT USER OBJECT:", user);

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addingToCart, setAddingToCart] = useState(false);

  // 🔹 Fetch product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError("Failed to load product details");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // 🔹 Quantity handlers
  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  // 🔹 Add to cart
  const handleAddToCart = async () => {
    if (!user || !user.userId) {
      alert("User not loaded correctly. Please login again.");
      return;
    }

    setAddingToCart(true);
    try {
      await addToCart(user.userId, product.productId, quantity);
      alert("Product added to cart");
    } catch (err) {
      console.error("ADD TO CART ERROR:", err);
      alert("Failed to add product to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  // 🔹 UI states
  if (loading) {
    return (
      <div className="product-details-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-details-container">
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          <p>{error}</p>
          <button onClick={() => navigate("/products")} className="back-btn">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="product-details-container">
      <button onClick={() => navigate("/products")} className="back-link">
        ← Back to Products
      </button>

      <div className="product-details-content">
        {/* Product Image Section */}
        <div className="product-image-section">
          <div className="product-image-large">
            <span className="image-placeholder-icon">🛍️</span>
          </div>
        </div>

        {/* Product Info Section */}
        <div className="product-info-section">
          <div className="product-header">
            <h1 className="product-title">{product.productName}</h1>
            <div className="product-badge">In Stock</div>
          </div>

          <div className="product-price-section">
            <span className="product-price">₹ {product.price.toLocaleString()}</span>
            <span className="price-label">Inclusive of all taxes</span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-divider"></div>

          {/* Quantity Selector */}
          <div className="quantity-section">
            <label className="quantity-label">Quantity</label>
            <div className="quantity-controls">
              <button 
                onClick={decreaseQty} 
                className="quantity-btn"
                disabled={quantity <= 1}
              >
                <span>−</span>
              </button>

              <span className="quantity-display">{quantity}</span>

              <button onClick={increaseQty} className="quantity-btn">
                <span>+</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button
              onClick={handleAddToCart}
              className="add-to-cart-btn"
              disabled={addingToCart}
            >
              {addingToCart ? (
                <>
                  <span className="btn-spinner"></span>
                  Adding...
                </>
              ) : (
                <>
                  🛒 Add to Cart
                </>
              )}
            </button>

            <button className="buy-now-btn" onClick={handleAddToCart}>
              Buy Now
            </button>
          </div>

          {/* Product Features */}
          <div className="product-features">
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Free Delivery</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Easy Returns</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">✓</span>
              <span>Secure Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;