import React, { useState } from 'react';
import { useBooks } from '../context/BookContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';
import { ArrowLeft, Plus, Minus, MessageSquare, User } from 'lucide-react';

const BookDetails = ({ params, onNavigate }) => {
  const { books, addReview } = useBooks();
  const { addToCart } = useCart();
  const { currentUser } = useAuth();
  
  const bookId = params?.id;
  const book = books.find((b) => b.id === bookId);

  const [quantity, setQuantity] = useState(1);
  const [reviewUser, setReviewUser] = useState(currentUser ? currentUser.name : '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!book) {
    return (
      <div className="container" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>Book Not Found</h2>
        <p>The requested book does not exist or has been removed.</p>
        <button className="btn btn-primary" onClick={() => onNavigate('home')}>
          Back to Browse
        </button>
      </div>
    );
  }

  const handleIncrement = () => setQuantity((q) => q + 1);
  const handleDecrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    addToCart(book, quantity);
    setSuccessMsg(`Added ${quantity} copy/copies to your cart!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    addReview(book.id, {
      user: reviewUser.trim() || 'Anonymous',
      rating: reviewRating,
      comment: reviewComment
    });

    setReviewComment('');
    if (!currentUser) setReviewUser('');
    setReviewRating(5);
    
    // Inform review added
    alert('Thank you! Your review has been added.');
  };

  return (
    <div className="book-details-page animate-fade-in">
      <button className="btn btn-secondary back-btn" onClick={() => onNavigate('home')}>
        <ArrowLeft size={16} />
        <span>Back to Catalog</span>
      </button>

      <div className="book-details-container">
        {/* Left Side: Cover Image */}
        <div className="book-details-cover-wrapper">
          {book.image ? (
            <img src={book.image} alt={book.title} className="book-details-cover" />
          ) : (
            <div className="book-details-fallback-cover">
              <div className="fallback-spine"></div>
              <div className="fallback-content">
                <span className="fallback-category">{book.category}</span>
                <h2 className="fallback-title">{book.title}</h2>
                <span className="fallback-author">{book.author}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Details Info */}
        <div className="book-details-info">
          <span className="details-category-tag">{book.category}</span>
          <h1 className="details-title">{book.title}</h1>
          <p className="details-author">By <span className="author-name">{book.author}</span></p>

          <div className="details-rating-row">
            <StarRating rating={book.rating} size={18} />
            <span className="details-rating-number">{book.rating.toFixed(1)}</span>
            <span className="details-reviews-count">
              ({book.reviews?.length || 0} {book.reviews?.length === 1 ? 'review' : 'reviews'})
            </span>
          </div>

          <p className="details-price">${book.price.toFixed(2)}</p>

          <div className="details-divider"></div>

          <h3 className="section-subtitle">Synopsis</h3>
          <p className="details-description">{book.description}</p>

          <div className="details-divider"></div>

          {/* Add to Cart Control */}
          <div className="add-to-cart-controls">
            <div className="quantity-selector">
              <button className="btn btn-icon qty-btn" onClick={handleDecrement} aria-label="Decrease quantity">
                <Minus size={16} />
              </button>
              <span className="quantity-value">{quantity}</span>
              <button className="btn btn-icon qty-btn" onClick={handleIncrement} aria-label="Increase quantity">
                <Plus size={16} />
              </button>
            </div>
            
            <button className="btn btn-primary btn-large add-to-cart-btn" onClick={handleAddToCart}>
              Add to Shopping Cart
            </button>
          </div>

          {successMsg && (
            <div className="success-toast animate-slide-up">
              {successMsg}
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <div className="reviews-header">
          <MessageSquare className="reviews-header-icon" size={22} />
          <h2>Customer Reviews</h2>
        </div>

        <div className="reviews-grid-container">
          {/* Reviews List */}
          <div className="reviews-list-wrapper">
            {book.reviews && book.reviews.length > 0 ? (
              <div className="reviews-list">
                {book.reviews.map((rev) => (
                  <div key={rev.id} className="review-item animate-fade-in">
                    <div className="review-item-header">
                      <div className="reviewer-avatar">
                        <User size={14} />
                      </div>
                      <div className="reviewer-info">
                        <h4 className="reviewer-name">{rev.user}</h4>
                        <StarRating rating={rev.rating} size={12} />
                      </div>
                    </div>
                    <p className="review-comment">{rev.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-reviews-state">
                <p>No reviews yet. Be the first to share your thoughts on this book!</p>
              </div>
            )}
          </div>

          {/* Add Review Form */}
          <div className="add-review-form-wrapper">
            <h3>Write a Review</h3>
            <form onSubmit={handleReviewSubmit} className="review-form">
              <div className="form-group">
                <label htmlFor="review-name">Your Name</label>
                <input
                  type="text"
                  id="review-name"
                  value={reviewUser}
                  onChange={(e) => setReviewUser(e.target.value)}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Overall Rating</label>
                <div style={{ padding: '0.25rem 0' }}>
                  <StarRating
                    rating={reviewRating}
                    size={22}
                    interactive={true}
                    onRatingChange={setReviewRating}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="review-comment">Review Content</label>
                <textarea
                  id="review-comment"
                  rows="4"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="What did you think of the book? Share your thoughts..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary review-submit-btn">
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
