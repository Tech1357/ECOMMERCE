import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SpecialsSection.css';
import womenSandal from '../assets/women sandal.jpg';
import payceeImage from '../assets/style-co-womens-paycee-two-piece-dress-sandals-created-for-macys.jpg';
import rayPumps from '../assets/ray pumps.jpg';
import highHeels from '../assets/high heels.jpg';
import phillyImage from '../assets/philly.jpg';

export default function SpecialsSection() {
  const navigate = useNavigate();

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  const products = [
    {
      id: 1,
      brand: "Style & Co",
      name: "Women's Saleeney Wedge Sandals",
      originalPrice: 59.50,
      salePrice: 41.65,
      rating: 4,
      reviews: 702,
      image: womenSandal,
      label: "Limited-Time Special"
    },
    {
      id: 2,
      brand: "Style & Co",
      name: "Women's Paycee Two-Piece Sandals",
      originalPrice: 59.50,
      salePrice: 35.70,
      rating: 4,
      reviews: 706,
      image: payceeImage,
      label: "Limited-Time Special"
    },
    {
      id: 3,
      brand: "Clarks",
      name: "Women's Kataleyna Rae Pumps",
      originalPrice: 99.99,
      salePrice: 59.40,
      rating: 4,
      reviews: 69,
      image: rayPumps,
      label: "Limited-Time Special"
    },
    {
      id: 4,
      brand: "Style & Co",
      name: "Women's Honniee Cone-Heel Sandals",
      originalPrice: 69.50,
      salePrice: 48.65,
      rating: 4,
      reviews: 14,
      image: highHeels,
      label: "Limited-Time Special"
    },
    {
      id: 5,
      brand: "Style & Co",
      name: "Women's Phillys Two-Piece Sandals",
      originalPrice: 69.50,
      salePrice: 41.70,
      rating: 4,
      reviews: 396,
      image: phillyImage,
      label: "Limited-Time Special"
    }
  ];

  return (
    <section className="specials-section">
      <div className="specials-header">
        <h2>Limited-Time Specials</h2>
        <button className="view-all-btn">View All</button>
      </div>
      
      <div className="products-grid">
        {products.map(product => (
          <div 
            key={product.id} 
            className="product-card"
            onClick={() => handleProductClick(product.id)}
          >
            <div className="product-image-container">
              <img src={product.image} alt={product.name} className="product-image" />
              <button className="wishlist-btn">♡</button>
            </div>
            
            <div className="product-info">
              <div className="product-brand">{product.brand}</div>
              <div className="product-name">{product.name}</div>
              
              {product.label && (
                <div className="product-label">{product.label}</div>
              )}
              
              <div className="product-pricing">
                <div className="original-price">${product.originalPrice.toFixed(2)}</div>
                <div className="sale-price">Sale ${product.salePrice.toFixed(2)}</div>
              </div>
              
              <div className="product-rating">
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < product.rating ? 'star filled' : 'star'}>★</span>
                  ))}
                </div>
                <span className="review-count">({product.reviews})</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}




