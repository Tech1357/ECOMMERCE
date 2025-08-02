import React from 'react';
import './HeroSection.css';

function HeroSection() {
  const categories = [
    'Women', 'Men', 'Kids', 'Shoes', 'Handbags', 
    'Jewelry', 'Bed & Bath', 'Home', 'All Specials'
  ];

  return (
    <div className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Memorial Day Sale</h1>
          <h2>20-60% summer styles</h2>
          <p>+ Star Money Bonus Days</p>
          <div className="sale-badge">Ends Monday!</div>
        </div>
      </div>
      
      <div className="category-tabs">
        {categories.map((category, index) => (
          <button key={index} className="category-tab">
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default HeroSection;



