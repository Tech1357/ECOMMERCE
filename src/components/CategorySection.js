import React from 'react';
import './CategorySection.css';
import watchesImage from '../assets/watches&jewellery.webp';
import cologneImage from '../assets/cologne.webp';
import leatherImage from '../assets/leather.avif';
import fitnessImage from '../assets/fitness.webp';
import groomingImage from '../assets/grooming.jpg';
import sneakersImage from '../assets/sneakers.webp';

export default function CategorySection() {
  const categories = [
    {
      id: 1,
      name: "Watches & Jewelry",
      image: watchesImage,
      bgColor: "#F5F5DC"
    },
    {
      id: 2,
      name: "Cologne",
      image: cologneImage,
      bgColor: "#E6E6FA"
    },
    {
      id: 3,
      name: "Leather Goods",
      image: leatherImage,
      bgColor: "#F5F5DC"
    },
    {
      id: 4,
      name: "Activewear & Fitness",
      image: fitnessImage,
      bgColor: "#90EE90"
    },
    {
      id: 5,
      name: "Grooming",
      image: groomingImage,
      bgColor: "#ADD8E6"
    },
    {
      id: 6,
      name: "Sneakers & Shoes",
      image: sneakersImage,
      bgColor: "#D3D3D3"
    }
  ];

  return (
    <section className="category-section">
      <div className="categories-grid">
        {categories.map(category => (
          <div key={category.id} className="category-item">
            <div 
              className="category-circle"
              style={{ backgroundColor: category.bgColor }}
            >
              <img 
                src={category.image} 
                alt={category.name}
                className="category-image"
              />
            </div>
            <h3 className="category-name">{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}



