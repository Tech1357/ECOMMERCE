import React, { useState } from 'react';
import './OrderForm.css';

function OrderForm({ product, quantity, onClose }) {
  const [orderData, setOrderData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card'
  });

  const totalPrice = (product.salePrice || product.originalPrice) * quantity;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Order submitted:', { product, quantity, orderData, totalPrice });
    alert('Order placed successfully!');
    onClose();
  };

  const handleChange = (e) => {
    setOrderData({
      ...orderData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="order-form-overlay">
      <div className="order-form-container">
        <div className="order-form-header">
          <h2>Place Your Order</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="order-item">
            <img src={product.image} alt={product.name} />
            <div className="item-details">
              <h4>{product.name}</h4>
              <p>Brand: {product.brand}</p>
              <p>Quantity: {quantity}</p>
              <p className="item-price">${totalPrice.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="order-form">
          <div className="form-section">
            <h3>Shipping Information</h3>
            <div className="form-row">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={orderData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={orderData.lastName}
                onChange={handleChange}
                required
              />
            </div>
            
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={orderData.email}
              onChange={handleChange}
              required
            />
            
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={orderData.phone}
              onChange={handleChange}
              required
            />
            
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={orderData.address}
              onChange={handleChange}
              required
            />
            
            <div className="form-row">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={orderData.city}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="zipCode"
                placeholder="ZIP Code"
                value={orderData.zipCode}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-section">
            <h3>Payment Method</h3>
            <div className="payment-options">
              <label>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={orderData.paymentMethod === 'card'}
                  onChange={handleChange}
                />
                Credit/Debit Card
              </label>
              <label>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="paypal"
                  checked={orderData.paymentMethod === 'paypal'}
                  onChange={handleChange}
                />
                PayPal
              </label>
              <label>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={orderData.paymentMethod === 'cod'}
                  onChange={handleChange}
                />
                Cash on Delivery
              </label>
            </div>
          </div>

          <div className="order-total">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default OrderForm;