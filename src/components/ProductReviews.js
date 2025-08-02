import React, { useState } from 'react';
import './ProductReviews.css';

function ProductReviews({ productId }) {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      userName: "John D.",
      rating: 5,
      comment: "Excellent product! Highly recommended.",
      date: "2024-01-15"
    },
    {
      id: 2,
      userName: "Sarah M.",
      rating: 4,
      comment: "Good quality, fast delivery.",
      date: "2024-01-10"
    }
  ]);

  const [newReview, setNewReview] = useState({
    userName: '',
    rating: 5,
    comment: ''
  });

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const review = {
      id: Date.now(),
      ...newReview,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews([review, ...reviews]);
    setNewReview({ userName: '', rating: 5, comment: '' });
  };

  return (
    <div className="product-reviews">
      <h2>Customer Reviews</h2>
      
      <div className="reviews-summary">
        <div className="average-rating">
          <span className="rating-number">4.5</span>
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < 4 ? 'star filled' : 'star'}>★</span>
            ))}
          </div>
          <span>({reviews.length} reviews)</span>
        </div>
      </div>

      <div className="add-review">
        <h3>Write a Review</h3>
        <form onSubmit={handleSubmitReview}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Your name"
              value={newReview.userName}
              onChange={(e) => setNewReview({...newReview, userName: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Rating:</label>
            <select 
              value={newReview.rating}
              onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
            >
              {[5,4,3,2,1].map(num => (
                <option key={num} value={num}>{num} Star{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <textarea
              placeholder="Write your review..."
              value={newReview.comment}
              onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
              required
            />
          </div>
          
          <button type="submit">Submit Review</button>
        </form>
      </div>

      <div className="reviews-list">
        {reviews.map(review => (
          <div key={review.id} className="review-item">
            <div className="review-header">
              <span className="reviewer-name">{review.userName}</span>
              <div className="review-rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < review.rating ? 'star filled' : 'star'}>★</span>
                ))}
              </div>
              <span className="review-date">{review.date}</span>
            </div>
            <p className="review-comment">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductReviews;