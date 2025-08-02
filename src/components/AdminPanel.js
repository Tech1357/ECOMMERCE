import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import './AdminPanel.css';

export default function AdminPanel() {
  const { dispatch } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    originalPrice: '',
    salePrice: '',
    category: '',
    description: '',
    stock: ''
  });
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    Object.keys(formData).forEach(key => {
      formDataToSend.append(key, formData[key]);
    });
    if (image) {
      formDataToSend.append('image', image);
    }

    try {
      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        body: formDataToSend
      });
      
      if (response.ok) {
        const newProduct = await response.json();
        dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
        setFormData({
          name: '', brand: '', originalPrice: '', salePrice: '',
          category: '', description: '', stock: ''
        });
        setImage(null);
        alert('Product added successfully!');
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  return (
    <div className="admin-panel">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Brand"
          value={formData.brand}
          onChange={(e) => setFormData({...formData, brand: e.target.value})}
          required
        />
        <input
          type="number"
          placeholder="Original Price"
          value={formData.originalPrice}
          onChange={(e) => setFormData({...formData, originalPrice: e.target.value})}
          required
        />
        <input
          type="number"
          placeholder="Sale Price (optional)"
          value={formData.salePrice}
          onChange={(e) => setFormData({...formData, salePrice: e.target.value})}
        />
        <select
          value={formData.category}
          onChange={(e) => setFormData({...formData, category: e.target.value})}
          required
        >
          <option value="">Select Category</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="accessories">Accessories</option>
        </select>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />
        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
        />
        <input
          type="number"
          placeholder="Stock Quantity"
          value={formData.stock}
          onChange={(e) => setFormData({...formData, stock: e.target.value})}
          required
        />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}