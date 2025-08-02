import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';
import { useNavigate } from 'react-router-dom';
import './CheckoutPage.css';

function CheckoutPage() {
  const { items, getTotalItems, clearCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    upiId: ''
  });

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.salePrice || item.price) * item.quantity, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create order object
    const order = {
      items: [...items],
      total: getTotalPrice() * 1.08,
      customerInfo: orderData
    };
    
    // Add order to orders context
    addOrder(order);
    
    alert('Your order has been placed successfully! Thank you for shopping with us.');
    clearCart();
    navigate('/');
  };

  const handleChange = (e) => {
    setOrderData({
      ...orderData,
      [e.target.name]: e.target.value
    });
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    const formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    if (formattedValue.length <= 19) {
      setOrderData({
        ...orderData,
        cardNumber: formattedValue
      });
    }
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setOrderData({
      ...orderData,
      expiryDate: value
    });
  };

  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length <= 4) {
      setOrderData({
        ...orderData,
        cvv: value
      });
    }
  };

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-checkout">
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate('/')} className="continue-shopping-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="checkout-items">
            {items.map((item) => (
              <div key={item.id} className="checkout-item">
                <img src={item.image} alt={item.name} className="checkout-item-image" />
                <div className="checkout-item-details">
                  <h4>{item.name}</h4>
                  <p className="checkout-item-brand">{item.brand}</p>
                  <p className="checkout-item-price">${(item.salePrice || item.price).toFixed(2)} x {item.quantity}</p>
                  <p className="checkout-item-subtotal">
                    Subtotal: ${((item.salePrice || item.price) * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="order-totals">
            <div className="total-line">
              <span>Items ({getTotalItems()}):</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="total-line">
              <span>Shipping:</span>
              <span>FREE</span>
            </div>
            <div className="total-line">
              <span>Tax:</span>
              <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
            </div>
            <div className="total-line final-total">
              <strong>
                <span>Total:</span>
                <span>${(getTotalPrice() * 1.08).toFixed(2)}</span>
              </strong>
            </div>
          </div>
        </div>

        <div className="checkout-form">
          <h2>Shipping Information</h2>
          <form onSubmit={handleSubmit}>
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

            <div className="payment-section">
              <h3>Payment Method</h3>
              <div className="payment-options">
                <label className={orderData.paymentMethod === 'card' ? 'selected' : ''}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={orderData.paymentMethod === 'card'}
                    onChange={handleChange}
                  />
                  💳 Credit/Debit Card
                </label>
                <label className={orderData.paymentMethod === 'paypal' ? 'selected' : ''}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={orderData.paymentMethod === 'paypal'}
                    onChange={handleChange}
                  />
                  📱 PayPal / UPI
                </label>
                <label className={orderData.paymentMethod === 'cod' ? 'selected' : ''}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={orderData.paymentMethod === 'cod'}
                    onChange={handleChange}
                  />
                  💵 Cash on Delivery
                </label>
              </div>

              {orderData.paymentMethod === 'card' && (
                <div className="payment-details card-details">
                  <h4>💳 Card Details</h4>
                  <div className="form-row">
                    <input
                      type="text"
                      name="cardName"
                      placeholder="Cardholder Name"
                      value={orderData.cardName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="Card Number (1234 5678 9012 3456)"
                      value={orderData.cardNumber}
                      onChange={handleCardNumberChange}
                      maxLength="19"
                      required
                    />
                  </div>
                  <div className="form-row">
                    <input
                      type="text"
                      name="expiryDate"
                      placeholder="MM/YY"
                      value={orderData.expiryDate}
                      onChange={handleExpiryChange}
                      maxLength="5"
                      required
                    />
                    <input
                      type="text"
                      name="cvv"
                      placeholder="CVV"
                      value={orderData.cvv}
                      onChange={handleCvvChange}
                      maxLength="4"
                      required
                    />
                  </div>
                  <div className="payment-icons">
                    <span>💳 We accept: Visa, MasterCard, American Express</span>
                  </div>
                </div>
              )}

              {orderData.paymentMethod === 'paypal' && (
                <div className="payment-details upi-details">
                  <h4>📱 UPI Payment Details</h4>
                  <div className="form-row">
                    <input
                      type="text"
                      name="upiId"
                      placeholder="Enter UPI ID (example@paytm, example@gpay)"
                      value={orderData.upiId}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="payment-icons">
                    <span>📱 Supported: Google Pay, PhonePe, Paytm, BHIM UPI</span>
                  </div>
                </div>
              )}

              {orderData.paymentMethod === 'cod' && (
                <div className="payment-details cod-details">
                  <h4>💵 Cash on Delivery</h4>
                  <div className="cod-info">
                    <p>✅ Pay when your order is delivered</p>
                    <p>💰 Additional charges may apply</p>
                    <p>📦 Available for orders under ₹50,000</p>
                  </div>
                </div>
              )}
            </div>

            <button type="submit" className="place-order-btn">
              Place Order - ${(getTotalPrice() * 1.08).toFixed(2)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;





