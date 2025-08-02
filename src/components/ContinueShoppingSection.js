import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ContinueShoppingSection.css';
import poolImage from '../assets/pool.webp';
import summerImage from '../assets/summer.webp';
import purpleImage from '../assets/purple.webp';
import bagsImage from '../assets/bags.webp';
import shoesImage from '../assets/shoes.jpg';
import softShellVestImage from '../assets/Men\'s Soft Shell Vest.png';
import leatherBeltImage from '../assets/Men\'s Leather Big and Tall Reversible Belt.jpg';
import stretchVestImage from '../assets/Men\'s Infinite Stretch Soft Shell Vest.webp';
import downVestImage from '../assets/Men\'s Lightweight Down Alternative Vest.jpg';
import jeansImage from '../assets/Men\'s 501® Original Fit Jeans.jpg';

export default function ContinueShoppingSection() {
  const navigate = useNavigate();

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <section className="continue-shopping-section">
      {/* Summer Banner */}
      <div className="summer-banner">
        <div className="banner-header">
          <div className="color-bar">
            <div className="color-segment orange"></div>
            <div className="color-segment gray"></div>
            <div className="color-segment yellow"></div>
            <div className="color-segment teal"></div>
          </div>
          <h2>Save on summer essentials + members earn Star Money faster</h2>
        </div>
        
        <div className="banner-images">
          <img src={poolImage} alt="Pool activities" />
          <img src={summerImage} alt="Men's summer shirt" />
          <img src={purpleImage} alt="Purple dress" />
          <img src={bagsImage} alt="Summer handbag" />
          <img src={shoesImage} alt="Summer shoes" />
        </div>
      </div>

      {/* Continue Shopping Products */}
      <div className="section-header">
        <h2>Continue Shopping</h2>
      </div>
      
      <div className="products-carousel">
        <div className="product-card" onClick={() => handleProductClick(6)}>
          <div className="product-image-container">
            <img src={softShellVestImage} alt="Men's Soft Shell Vest" />
            <button className="wishlist-btn">♡</button>
          </div>
          <div className="product-info">
            <div className="product-brand">Hawke & Co.</div>
            <div className="product-name">Men's Soft Shell Vest</div>
            <div className="product-label">Limited-Time Special</div>
            <div className="product-pricing">
              <div className="original-price">$100.00</div>
              <div className="was-price">Was $60.00</div>
              <div className="sale-price">Sale $40.00</div>
            </div>
            <div className="product-rating">
              <div className="stars">★★★★★</div>
              <span className="review-count">(19)</span>
            </div>
          </div>
        </div>

        <div className="product-card" onClick={() => handleProductClick(7)}>
          <div className="product-image-container">
            <img src={leatherBeltImage} alt="Men's Leather Belt" />
            <button className="wishlist-btn">♡</button>
          </div>
          <div className="product-info">
            <div className="product-brand">Perry Ellis Portfolio</div>
            <div className="product-name">Men's Leather Big and Tall Reversible Belt</div>
            <div className="product-label">Limited-Time Special</div>
            <div className="product-pricing">
              <div className="original-price">$52.50</div>
              <div className="sale-price">Sale $30.99</div>
            </div>
            <div className="product-rating">
              <div className="stars">★★★★☆</div>
              <span className="review-count">(50)</span>
            </div>
          </div>
        </div>

        <div className="product-card" onClick={() => handleProductClick(8)}>
          <div className="product-image-container">
            <img src={stretchVestImage} alt="Men's Stretch Vest" />
            <button className="wishlist-btn">♡</button>
          </div>
          <div className="product-info">
            <div className="product-brand">Calvin Klein</div>
            <div className="product-name">Men's Infinite Stretch Soft Shell Vest</div>
            <div className="product-label">Limited-Time Special</div>
            <div className="product-pricing">
              <div className="original-price">$125.00</div>
              <div className="sale-price">Sale $50.00</div>
            </div>
            <div className="product-rating">
              <div className="stars">★★★★☆</div>
              <span className="review-count">(39)</span>
            </div>
          </div>
        </div>

        <div className="product-card" onClick={() => handleProductClick(9)}>
          <div className="product-image-container">
            <img src={downVestImage} alt="Men's Down Vest" />
            <button className="wishlist-btn">♡</button>
          </div>
          <div className="product-info">
            <div className="product-brand">Alpine Swiss</div>
            <div className="product-name">Men's Lightweight Down Alternative Vest</div>
            <div className="product-pricing">
              <div className="regular-price">$34.99</div>
            </div>
            <div className="product-rating">
              <div className="stars">★★★★★</div>
              <span className="review-count">(1)</span>
            </div>
          </div>
        </div>

        <div className="product-card" onClick={() => handleProductClick(10)}>
          <div className="product-image-container">
            <img src={jeansImage} alt="Men's 501 Jeans" />
            <button className="wishlist-btn">♡</button>
          </div>
          <div className="product-info">
            <div className="product-brand">Levi's</div>
            <div className="product-name">Men's 501® Original Fit Jeans</div>
            <div className="product-label">Limited-Time Special</div>
            <div className="product-pricing">
              <div className="original-price">$79.50</div>
              <div className="sale-price">Sale $55.65</div>
            </div>
            <div className="product-rating">
              <div className="stars">★★★★☆</div>
              <span className="review-count">(4,367)</span>
            </div>
          </div>
        </div>
        
        <button className="carousel-nav next">›</button>
      </div>
    </section>
  );
}





