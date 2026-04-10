import React, { useState, useEffect } from "react";
import axios from "axios";

const ProductSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      // If search bar is empty, clear the product list
      if (!searchTerm.trim()) {
        setProducts([]);
        return;
      }

      setLoading(true);
      try {
        // CORRECTED URL: Combines your lakshu domain with the search parameter
        const response = await axios.get(
          `https://lakshu.pythonanywhere.com/api/search/?search=${searchTerm}`,
        );

        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
      setLoading(false);
    };

    // Optimization: Wait 300ms after user stops typing before calling API
    const delayDebounceFn = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h2 className="text-center" style={{ marginBottom: "20px" }}>
        Project 3: E-Commerce Search
      </h2>

      <input
        type="text"
        value={searchTerm}
        placeholder="Search for products (e.g., 'Laptop')..."
        className="form-control mb-4"
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          boxSizing: "border-box",
        }}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {loading && <p style={{ textAlign: "center" }}>Searching...</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {products.length > 0
          ? products.map((product) => (
              <div key={product.id} style={cardStyle}>
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    style={imgStyle}
                  />
                ) : (
                  <div style={noImgStyle}>No Image Available</div>
                )}
                <h5 style={{ margin: "10px 0" }}>{product.name}</h5>
                <p
                  style={{
                    color: "#666",
                    fontSize: "14px",
                    height: "40px",
                    overflow: "hidden",
                  }}
                >
                  {product.description}
                </p>
                <strong style={{ color: "#007bff", fontSize: "18px" }}>
                  ${product.price}
                </strong>
              </div>
            ))
          : !loading &&
            searchTerm && (
              <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
                No products found matching "{searchTerm}".
              </p>
            )}
      </div>
    </div>
  );
};

// Styling
const cardStyle = {
  border: "1px solid #ddd",
  padding: "15px",
  borderRadius: "10px",
  textAlign: "center",
  background: "#fff",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
};

const imgStyle = {
  width: "100%",
  height: "150px",
  objectFit: "cover",
  borderRadius: "5px",
};

const noImgStyle = {
  height: "150px",
  background: "#eee",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "5px",
  fontSize: "12px",
};

export default ProductSearch;
