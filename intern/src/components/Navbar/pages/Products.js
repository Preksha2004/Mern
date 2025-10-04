import React, { useState, useEffect } from "react";
import "./css/Products.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Products() {
  const [formData, setFormData] = useState({ title: "", description: "", image: null });
  const [products, setProducts] = useState([]);
  const [editingProductId, setEditingProductId] = useState(null);
  const isAdmin = localStorage.getItem("isAdmin") === "true";
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5555/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  const handleView = (id) => {
    navigate(`/products/${id}`);
  };

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [id]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("image", formData.image);
  
    try {
      const response = await fetch("http://localhost:5555/products", {
        method: "POST",
        body: data,
      });
  
      if (response.ok) {
        alert("Product added successfully!");
        setFormData({ title: "", description: "", image: null });
  
        const updatedProducts = await fetch("http://localhost:5555/products").then((res) =>
          res.json()
        );
        setProducts(updatedProducts);
      } else {
        const errorData = await response.json();
        console.error("Error response:", errorData);
        alert("Error adding product.");
      }
    } catch (error) {
      console.error("Upload failed:", error.response || error.message || error);
      alert("Server error. Please try again.");
    }
  };
  

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5555/products/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setProducts(products.filter((product) => product._id !== id));
      } else {
        alert("Error deleting product.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error. Please try again.");
    }
  };

  const handleEdit = (product) => {
    setEditingProductId(product._id);
    setFormData({
      title: product.title,
      description: product.description,
      image: null,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
  
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
  
    if (formData.image) {
      data.append("image", formData.image);
    }
  
    try {
      const response = await fetch(`http://localhost:5555/products/${editingProductId}`, {
        method: "PUT",
        body: data,
      });
  
      if (response.ok) {
        alert("Product updated successfully!");
        setFormData({ title: "", description: "", image: null });
        setEditingProductId(null);
  
        const updatedProducts = await fetch("http://localhost:5555/products").then((res) =>
          res.json()
        );
        setProducts(updatedProducts);
      } else {
        const errorData = await response.json();
        console.error("Error updating product:", errorData);
        alert("Error updating product.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error. Please try again.");
    }
  };
  

  return (
    <>
      {isAdmin && (
        <div className="form-container">
          <h2>{editingProductId ? "Edit Product" : "Add Product"}</h2>
          <p>{editingProductId ? "Update the product details" : "Enter product details below:"}</p>

          <form id="productForm" onSubmit={editingProductId ? handleUpdate : handleSubmit}>
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              placeholder="Enter product title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <label htmlFor="image">Image</label>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={handleChange}
              required
            />

            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              placeholder="Enter product description"
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">{editingProductId ? "Update Product" : "Add Product"}</button>
          </form>
        </div>
      )}

      <div className="product-list-container">
        <h2>Product List</h2>
        <div className="product-cards">
          {products.map((product) => (
            <div className="product-card" key={product._id}>
              <img src={`http://localhost:5555/uploads/${product.image}`}  alt="" className="img" />
              <h3>{product.title}</h3>
              <p>{product.description}</p>

              <div className="button-container">
                <button className="edit-button" onClick={() => handleEdit(product)}>Edit</button>
                <button className="delete-button" onClick={() => handleDelete(product._id)}>Delete</button>
                <Link to={`/products/${product._id}`}>
                  <button className="view-button" onClick={() => handleView(product._id)}>View</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
