import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const StarRating = ({ rating, size = 16, interactive = false, onRatingChange }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3 && rating - fullStars <= 0.7;

  for (let i = 1; i <= 5; i++) {
    if (interactive) {
      stars.push(
        <Star
          key={i}
          size={size}
          className={`star-icon interactive ${i <= rating ? 'filled' : 'empty'}`}
          onClick={() => onRatingChange && onRatingChange(i)}
          style={{ cursor: 'pointer', transition: 'transform 0.15s ease' }}
        />
      );
    } else {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={size} className="star-icon filled" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<StarHalf key={i} size={size} className="star-icon half" />);
      } else {
        stars.push(<Star key={i} size={size} className="star-icon empty" />);
      }
    }
  }

  return <div className="star-rating" style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>{stars}</div>;
};

export default StarRating;
