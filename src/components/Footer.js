import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-section">
          <h3>Get to Know Us</h3>
          <ul>
            <li><a href="#">About BuyNSell</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press Releases</a></li>
            <li><a href="#">BuyNSell Science</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Connect with Us</h3>
          <ul>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Make Money with Us</h3>
          <ul>
            <li><a href="#">Sell on BuyNSell</a></li>
            <li><a href="#">Sell under BuyNSell Accelerator</a></li>
            <li><a href="#">Protect and Build Your Brand</a></li>
            <li><a href="#">BuyNSell Global Selling</a></li>
            <li><a href="#">Supply to BuyNSell</a></li>
            <li><a href="#">Become an Affiliate</a></li>
            <li><a href="#">Fulfillment by BuyNSell</a></li>
            <li><a href="#">Advertise Your Products</a></li>
            <li><a href="#">BuyNSell Pay on Merchants</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Let Us Help You</h3>
          <ul>
            <li><a href="#">Your Account</a></li>
            <li><a href="#">Returns Centre</a></li>
            <li><a href="#">Recalls and Product Safety Alerts</a></li>
            <li><a href="#">100% Purchase Protection</a></li>
            <li><a href="#">BuyNSell App Download</a></li>
            <li><a href="#">Help</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-brand">
        <div className="brand-logo">
          <span className="text-3xl font-bold text-white flex items-center">
            <span className="text-4xl mr-1">★</span>BuyNSell
          </span>
        </div>
        <div className="footer-controls">
          <span>🌐 English</span>
          <span>🇮🇳 India</span>
        </div>
      </div>

      <div className="footer-services">
        <div className="service-group">
          <div className="service-item">
            <h4>BuyBooks</h4>
            <p>Books, art & collectibles</p>
          </div>
          <div className="service-item">
            <h4>Shopbop</h4>
            <p>Designer Fashion Brands</p>
          </div>
        </div>

        <div className="service-group">
          <div className="service-item">
            <h4>BuyNSell Web Services</h4>
            <p>Scalable Cloud Computing Services</p>
          </div>
          <div className="service-item">
            <h4>BuyNSell Business</h4>
            <p>Everything For Your Business</p>
          </div>
        </div>

        <div className="service-group">
          <div className="service-item">
            <h4>Audible</h4>
            <p>Download Audiobooks</p>
          </div>
          <div className="service-item">
            <h4>Prime Now</h4>
            <p>2-Hour Delivery on Everyday Items</p>
          </div>
        </div>

        <div className="service-group">
          <div className="service-item">
            <h4>IMDb</h4>
            <p>Movies, TV & Celebrities</p>
          </div>
          <div className="service-item">
            <h4>BuyNSell Prime Music</h4>
            <p>100 million songs, ad-free</p>
            <p>Over 15 million podcast episodes</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-links">
          <a href="#">Conditions of Use & Sale</a>
          <a href="#">Privacy Notice</a>
          <a href="#">Interest-Based Ads</a>
        </div>
        <p className="copyright">© 1996-2025, BuyNSell.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
}

