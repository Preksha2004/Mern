import express from "express";
import { Product } from "../models/products.js";
import upload from "../middleware/uploads.js";
import fs from "fs";
import path from "path";
const router = express.Router();

router.post("/", upload.single("image"), async (req, res) => {
    try {
      const { title, description } = req.body;
      const image = req.file?.filename;
       if(!title||!description||!image){
        return res.status(400).json({message:"All fields are required"})
       }
      const newProduct = new Product({ title, description, image });
      await newProduct.save();
  
      res.status(201).json({message:"Product added successfully"});
    } catch (error) {
      console.error("Error saving product:", error.message);
      res.status(500).json({ message: "Error adding product", error: error.message });
    }
  });
  

router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete("/:id", async (req, res) => {
  try {
      const { id } = req.params;
      const deletedProduct = await Product.findByIdAndDelete(id);
      
      if (!deletedProduct) {
          return res.status(404).json({ error: "Product not found" });
      }
          const imagePath = path.join("uploads", deletedProduct.image);
          fs.unlink(imagePath, (err) => {
            if (err) {
              console.error("Image file not found or already deleted:", err.message);
            }
      });

      await Product.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Product deleted successfully!", data:deletedProduct });
  } catch (error) {
      res.status(500).json({ error: error.message });
  }
});

router.put("/:id", upload.single("image"), async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description } = req.body;
      let updateData = { title, description };
  
      if (req.file) {
        updateData.image = `/uploads/${req.file.filename}`;
      }
  
      const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });
  
      if (!updatedProduct) {
        return res.status(404).json({ error: "Product not found" });
      }
  
      res.status(200).json(updatedProduct);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
  


export default router;
