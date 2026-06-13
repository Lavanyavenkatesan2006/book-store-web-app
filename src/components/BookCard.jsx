import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import StarRating from './StarRating';

const BookCard = ({ book, onNavigate }) => {
  const { id, title, author, price, rating, category, image } = book;
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Avoid triggering card click navigation
    addToCart(book, 1);
  };

  return (
    <div className="book-card" onClick={() => onNavigate('book-details', { id })}>
      <div className="book-card-cover-container">
        {image ? (
          <img src={image} alt={title} className="book-card-image" loading="lazy" />
        ) : (
          <div className="book-card-fallback-cover">
            <div className="fallback-spine"></div>
            <div className="fallback-content">
              <span className="fallback-category">{category}</span>
              <h4 className="fallback-title">{title}</h4>
              <span className="fallback-author">{author}</span>
            </div>
          </div>
        )}
        <span className="book-card-category-tag">{category}</span>
      </div>

      <div className="book-card-info">
        <h3 className="book-card-title" title={title}>{title}</h3>
        <p className="book-card-author">{author}</p>
        
        <div className="book-card-rating-row">
          <StarRating rating={rating} size={14} />
          <span className="book-card-rating-number">{rating.toFixed(1)}</span>
        </div>

        <div className="book-card-footer">
          <span className="book-card-price">${price.toFixed(2)}</span>
          <button 
            className="btn btn-icon btn-primary book-card-cart-btn"
            onClick={handleAddToCart}
            title="Add to Cart"
            aria-label="Add to Cart"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
