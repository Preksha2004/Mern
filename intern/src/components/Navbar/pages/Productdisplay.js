import React, { useEffect, useState } from "react";
import "./css/Productdisplay.css";
import { Link } from "react-router-dom";

const ProductDisplay = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5555/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="product-display">
      <h2>Products</h2>
      <div className="product-cards">
        {products.length > 0 ? (
          products.map((product) => (
            <Link
              to={`/products/${product._id}`}
              key={product._id}
              className="link"
            >
              <div className="product-card">
                <img
                  src={`http://localhost:5555/uploads/${product.image}`}
                  alt={product.title}
                  className="img"
                />
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
            </Link>
          ))
        ) : (
          <p>No products available.</p>
        )}
      </div>
    </div>
  );
};

export default ProductDisplay;
