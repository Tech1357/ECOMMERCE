import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductDetailsPage.css';
import womenSandal from '../assets/women sandal.jpg';
import payceeImage from '../assets/style-co-womens-paycee-two-piece-dress-sandals-created-for-macys.jpg';
import rayPumps from '../assets/ray pumps.jpg';
import highHeels from '../assets/high heels.jpg';
import phillyImage from '../assets/philly.jpg';
import softShellVestImage from '../assets/Men\'s Soft Shell Vest.png';
import leatherBeltImage from '../assets/Men\'s Leather Big and Tall Reversible Belt.jpg';
import stretchVestImage from '../assets/Men\'s Infinite Stretch Soft Shell Vest.webp';
import downVestImage from '../assets/Men\'s Lightweight Down Alternative Vest.jpg';
import jeansImage from '../assets/Men\'s 501® Original Fit Jeans.jpg';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  // Complete product data with all products from both sections
  const allProducts = [
    {
      id: 1,
      brand: "Style & Co",
      name: "Women's Saleeney Wedge Sandals",
      price: 41.65,
      originalPrice: 59.50,
      salePrice: 41.65,
      rating: 4,
      reviews: 702,
      image: womenSandal,
      description: "Comfortable wedge sandals perfect for summer occasions. Features cushioned footbed and adjustable straps.",
      label: "Limited-Time Special"
    },
    {
      id: 2,
      brand: "Style & Co",
      name: "Women's Paycee Two-Piece Sandals",
      price: 35.70,
      originalPrice: 59.50,
      salePrice: 35.70,
      rating: 4,
      reviews: 706,
      image: payceeImage,
      description: "Elegant two-piece sandals with comfortable straps. Perfect for casual and semi-formal occasions.",
      label: "Limited-Time Special"
    },
    {
      id: 3,
      brand: "Clarks",
      name: "Women's Kataleyna Rae Pumps",
      price: 59.40,
      originalPrice: 99.99,
      salePrice: 59.40,
      rating: 4,
      reviews: 69,
      image: rayPumps,
      description: "Classic pumps with premium leather construction. Comfortable heel height for all-day wear.",
      label: "Limited-Time Special"
    },
    {
      id: 4,
      brand: "Style & Co",
      name: "Women's Honniee Cone-Heel Sandals",
      price: 48.65,
      originalPrice: 69.50,
      salePrice: 48.65,
      rating: 4,
      reviews: 14,
      image: highHeels,
      description: "Stylish cone-heel sandals with modern design. Perfect for evening occasions and parties.",
      label: "Limited-Time Special"
    },
    {
      id: 5,
      brand: "Style & Co",
      name: "Women's Phillys Two-Piece Sandals",
      price: 41.70,
      originalPrice: 69.50,
      salePrice: 41.70,
      rating: 4,
      reviews: 396,
      image: phillyImage,
      description: "Comfortable two-piece sandals with adjustable straps. Great for summer outings and casual wear.",
      label: "Limited-Time Special"
    },
    {
      id: 6,
      brand: "Hawke & Co.",
      name: "Men's Soft Shell Vest",
      price: 40.00,
      originalPrice: 100.00,
      salePrice: 40.00,
      rating: 5,
      reviews: 19,
      image: softShellVestImage,
      description: "Lightweight soft shell vest perfect for layering. Wind-resistant and breathable fabric.",
      label: "Limited-Time Special"
    },
    {
      id: 7,
      brand: "Perry Ellis Portfolio",
      name: "Men's Leather Big and Tall Reversible Belt",
      price: 30.99,
      originalPrice: 52.50,
      salePrice: 30.99,
      rating: 4,
      reviews: 50,
      image: leatherBeltImage,
      description: "Premium leather reversible belt with classic buckle. Perfect for both casual and formal occasions.",
      label: "Limited-Time Special"
    },
    {
      id: 8,
      brand: "Calvin Klein",
      name: "Men's Infinite Stretch Soft Shell Vest",
      price: 50.00,
      originalPrice: 125.00,
      salePrice: 50.00,
      rating: 4,
      reviews: 39,
      image: stretchVestImage,
      description: "Modern stretch vest with infinite comfort technology. Perfect for active lifestyle.",
      label: "Limited-Time Special"
    },
    {
      id: 9,
      brand: "Alpine Swiss",
      name: "Men's Lightweight Down Alternative Vest",
      price: 34.99,
      originalPrice: null,
      salePrice: null,
      rating: 5,
      reviews: 1,
      image: downVestImage,
      description: "Ultra-lightweight down alternative vest. Perfect for layering in cool weather."
    },
    {
      id: 10,
      brand: "Levi's",
      name: "Men's 501® Original Fit Jeans",
      price: 55.65,
      originalPrice: 79.50,
      salePrice: 55.65,
      rating: 4,
      reviews: 4367,
      image: jeansImage,
      description: "Classic 501® original fit jeans with authentic styling. Timeless design that never goes out of style.",
      label: "Limited-Time Special"
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const foundProduct = allProducts.find(p => p.id === parseInt(id));
    
    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAddedToCart(true);
    alert(`Added ${quantity} ${product.name} to cart!`);
    
    // Reset button text after 2 seconds
    setTimeout(() => {
      setIsAddedToCart(false);
    }, 2000);
  };

  if (!product) {
    return <div className="loading">Loading product details...</div>;
  }

  return (
    <div className="product-details-page">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <h2>{product.name}</h2>
        <p className="product-brand">{product.brand}</p>
        <p className="product-price">${(product.salePrice || product.price).toFixed(2)}</p>
        <p className="product-description">{product.description}</p>
        <div className="quantity-selector">
          <label htmlFor="quantity">Quantity:</label>
          <input
            type="number"
            id="quantity"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
          />
        </div>
        <button 
          className={`add-to-cart-btn ${isAddedToCart ? 'added' : ''}`}
          onClick={handleAddToCart}
        >
          {isAddedToCart ? 'Added to Cart ✓' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default ProductDetailsPage;






