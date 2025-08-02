import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import SignInForm from './SignInForm';
import SignUpForm from './SignUpForm';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrdersContext';
import { useUser } from '../context/UserContext';

function Header() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { items, getTotalItems, removeFromCart, clearCart } = useCart();
  const { orders } = useOrders();
  const { currentUser, isAuthenticated, signOut } = useUser();
  const navigate = useNavigate();
  
  const navItems = ['Women', 'Men', 'Kids', 'Home', 'Beauty', 'Shoes', 'Handbags', 'Jewelry', 'Furniture & Mattresses', 'Toys', 'Gifts', 'Trending', 'Sale'];

  const handleSignInClick = () => {
    setShowSignIn(true);
  };

  const handleSignUpClick = () => {
    setShowSignIn(false);
    setShowSignUp(true);
  };

  const handleSignInFromSignUp = () => {
    setShowSignUp(false);
    setShowSignIn(true);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleOrdersClick = () => {
    setShowOrders(true);
  };

  const handleLogout = () => {
    signOut();
    setShowProfileMenu(false);
    alert('You have been signed out successfully!');
  };

  const closeModals = () => {
    setShowSignIn(false);
    setShowSignUp(false);
    setShowCart(false);
    setShowOrders(false);
    setShowProfileMenu(false);
  };

  const handleCheckout = () => {
    setShowCart(false);
    navigate('/checkout');
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.salePrice || item.price) * item.quantity, 0);
  };

  return (
    <header className="header">
      <div className="header-main">
        <div className="header-container">
          <div className="logo">
            <h1>⭐ BuyNSell</h1>
          </div>
          <div className="search-bar">
            <input type="text" placeholder="Search" />
            <button>🔍</button>
          </div>
          <div className="header-actions">
            <span>See more of what you ❤️</span>
            
            {isAuthenticated ? (
              <div className="profile-container">
                <button 
                  className="profile-btn" 
                  onMouseEnter={() => setShowProfileMenu(true)}
                  onMouseLeave={() => setShowProfileMenu(false)}
                >
                  👤 {currentUser.firstName}
                </button>
                {showProfileMenu && (
                  <div 
                    className="profile-menu"
                    onMouseEnter={() => setShowProfileMenu(true)}
                    onMouseLeave={() => setShowProfileMenu(false)}
                  >
                    <div className="profile-menu-item">
                      <span>👤 Profile</span>
                    </div>
                    <div className="profile-menu-item" onClick={handleLogout}>
                      <span>🚪 Logout</span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button className="sign-in-btn" onClick={handleSignInClick}>Sign In</button>
            )}
            
            <button className="orders-btn" onClick={handleOrdersClick}>
              📋 {orders.length > 0 && <span className="orders-count">{orders.length}</span>}
            </button>
            <button className="cart-btn" onClick={handleCartClick}>
              🛍️ {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
            </button>
          </div>
        </div>
      </div>
      
      <nav className="main-nav">
        <div className="header-container">
          {navItems.map((item, index) => (
            <a key={index} href="#" className="nav-item">{item}</a>
          ))}
        </div>
      </nav>

      <SignInForm 
        isOpen={showSignIn}
        onClose={closeModals}
        onSignUp={handleSignUpClick}
      />
      
      <SignUpForm 
        isOpen={showSignUp}
        onClose={closeModals}
        onSignIn={handleSignInFromSignUp}
      />

      {/* Orders Modal */}
      {showOrders && (
        <div className="orders-modal-overlay" onClick={closeModals}>
          <div className="orders-modal" onClick={(e) => e.stopPropagation()}>
            <div className="orders-header">
              <h2>Your Orders</h2>
              <button className="close-btn" onClick={closeModals}>×</button>
            </div>
            
            <div className="orders-content">
              {orders.length === 0 ? (
                <p className="empty-orders">You haven't placed any orders yet</p>
              ) : (
                <div className="orders-list">
                  {orders.map((order) => (
                    <div key={order.id} className="order-item">
                      <div className="order-header">
                        <h4>Order #{order.id}</h4>
                        <span className="order-date">{order.date}</span>
                      </div>
                      <div className="order-items">
                        {order.items.map((item) => (
                          <div key={item.id} className="order-product">
                            <img src={item.image} alt={item.name} className="order-product-image" />
                            <div className="order-product-details">
                              <p className="order-product-name">{item.name}</p>
                              <p className="order-product-quantity">Qty: {item.quantity}</p>
                              <p className="order-product-price">${(item.salePrice || item.price).toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="order-total">
                        <strong>Total: ${order.total.toFixed(2)}</strong>
                      </div>
                      <div className="order-status">
                        <span className="status-badge">Order Placed</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {showCart && (
        <div className="cart-modal-overlay" onClick={closeModals}>
          <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Shopping Cart</h2>
              <button className="close-btn" onClick={closeModals}>×</button>
            </div>
            
            <div className="cart-content">
              {items.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
              ) : (
                <>
                  <div className="cart-items">
                    {items.map((item) => (
                      <div key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} className="cart-item-image" />
                        <div className="cart-item-details">
                          <h4>{item.name}</h4>
                          <p className="cart-item-brand">{item.brand}</p>
                          <p className="cart-item-price">${(item.salePrice || item.price).toFixed(2)}</p>
                          <p className="cart-item-quantity">Quantity: {item.quantity}</p>
                        </div>
                        <button 
                          className="remove-btn"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  
                  <div className="cart-footer">
                    <div className="cart-total">
                      <strong>Total: ${getTotalPrice().toFixed(2)}</strong>
                    </div>
                    <div className="cart-actions">
                      <button className="clear-cart-btn" onClick={clearCart}>
                        Clear Cart
                      </button>
                      <button className="checkout-btn" onClick={handleCheckout}>
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;







