import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// import "./css/ProductView.css";

const ProductView = () => {
  const { id } = useParams(); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5555/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-view">
       {product.image && <img src={`http://localhost:5555/uploads/${product.image}`} alt={product.title} style={{ width: "200px" }} />}
      <h2>{product.title}</h2>
      <p className="product-description">{product.description}</p>
    </div>
  );
};

export default ProductView;
