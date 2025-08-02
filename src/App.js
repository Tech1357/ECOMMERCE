import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { CartProvider } from './context/CartContext';
import { OrdersProvider } from './context/OrdersContext';
import { UserProvider } from './context/UserContext';
import Header from './components/Header';
import PromoBar from './components/PromoBar';
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CheckoutPage from './components/CheckoutPage';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <UserProvider>
      <AppProvider>
        <CartProvider>
          <OrdersProvider>
            <Router>
              <div className="App">
                <Header />
                <PromoBar />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/product/:id" element={<ProductDetailsPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                </Routes>
                <Footer />
              </div>
            </Router>
          </OrdersProvider>
        </CartProvider>
      </AppProvider>
    </UserProvider>
  );
}

export default App;






