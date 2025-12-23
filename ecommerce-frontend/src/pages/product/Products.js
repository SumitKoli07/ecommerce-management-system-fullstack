import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllProducts,
  searchProducts,
  getProductsByCategory,
} from "../../api/productApi";
import { getAllCategories } from "../../api/categoryApi";
import "./Products.css";

const Products = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // 🔹 Load products + categories
  useEffect(() => {
    fetchAllProducts();
    fetchCategories();
  }, []);

  const fetchAllProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await getAllCategories();
      console.log("CATEGORIES FROM API:", data); // 🔍 DEBUG
      setCategories(data);
    } catch (err) {
      console.error("Failed to load categories", err);
    }
  };

  // 🔍 Search products
  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      fetchAllProducts();
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await searchProducts(searchTerm);
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError("Search failed");
    } finally {
      setLoading(false);
    }
  };

  // 🏷️ Filter by category
  const handleCategoryChange = async (e) => {
    const categoryId = e.target.value;
    setSelectedCategory(categoryId);
    setSearchTerm("");

    if (!categoryId) {
      fetchAllProducts();
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await getProductsByCategory(categoryId);
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError("Failed to filter products");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="products-container">
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-container">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="products-container">
      <div className="products-header">
        <h2 className="products-title">Our Products</h2>
        <p className="products-subtitle">
          Discover our amazing collection
        </p>

        {/* 🔍 Search + Category Filter */}
        <div className="filters-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />

          <button onClick={handleSearch}>🔍 Search</button>

          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option
                key={cat.categoryId}
                value={cat.categoryId}
              >
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 📦 Empty state */}
      {products.length === 0 ? (
        <div className="empty-state">
          <span>📦</span>
          <p>No products found.</p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("");
              fetchAllProducts();
            }}
          >
            ← Back to All Products
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div
              key={product.productId}
              className="product-card"
              onClick={() =>
                navigate(`/products/${product.productId}`)
              }
            >
              <div className="product-image-placeholder">
                🛍️
              </div>

              <div className="product-info">
                <h4>{product.name}</h4>
                <p>
                  ₹ {(product.price ?? 0).toLocaleString()}
                </p>
                <p>{product.description}</p>
              </div>

              <button className="view-details-btn">
                View Details →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
