import React from 'react';
import './PromoBar.css';

function PromoBar() {
  const promos = [
    { text: "Extra 15% off", subtext: "Items selected MEMDAY", color: "#ff6b35" },
    { text: "30% off", subtext: "Swim for the family", color: "#4a90e2" },
    { text: "15-60% off", subtext: "Outdoor furniture", color: "#7ed321" },
    { text: "40% off", subtext: "Women's sandals", color: "#f5a623" }
  ];

  return (
    <div className="promo-bar">
      <div className="promo-container">
        {promos.map((promo, index) => (
          <div key={index} className="promo-item" style={{ backgroundColor: promo.color }}>
            <span className="promo-text">{promo.text}</span>
            <span className="promo-subtext">{promo.subtext}</span>
          </div>
        ))}
        <button className="more-btn">More</button>
      </div>
    </div>
  );
}

export default PromoBar;
