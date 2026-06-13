import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, ShoppingBag, Plus, Minus, CreditCard, ArrowRight } from 'lucide-react';

const Cart = ({ onNavigate }) => {
  const { cartItems, updateQuantity, removeFromCart, checkout, cartTotal } = useCart();
  const { currentUser } = useAuth();
  
  const [successOrder, setSuccessOrder] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const shippingFee = cartTotal >= 50 || cartTotal === 0 ? 0.00 : 4.99;
  const taxRate = 0.08; // 8% tax
  const estimatedTax = cartTotal * taxRate;
  const grandTotal = cartTotal + shippingFee + estimatedTax;

  const handleQtyChange = (itemId, val) => {
    updateQuantity(itemId, parseInt(val) || 0);
  };

  const handleCheckout = () => {
    if (!currentUser) {
      onNavigate('login', { redirect: 'cart' });
      return;
    }

    const res = checkout();
    if (res.success) {
      setSuccessOrder(res.order);
      // Wait 3.5 seconds, then navigate to profile to view order history
      setTimeout(() => {
        onNavigate('profile');
      }, 3500);
    } else {
      setErrorMsg(res.message || 'Checkout failed. Please try again.');
    }
  };

  if (successOrder) {
    return (
      <div className="cart-success-page animate-fade-in">
        <div className="success-card">
          <div className="success-icon-wrapper">
            <ShoppingBag size={48} className="success-icon" />
          </div>
          <h1>Order Confirmed!</h1>
          <p className="order-number-label">Order ID: <strong>{successOrder.id}</strong></p>
          <p className="success-desc">
            Thank you for shopping at NovaBooks. Your order of <strong>${successOrder.total.toFixed(2)}</strong> has been successfully placed.
          </p>
          <div className="shipping-timeline">
            <div className="timeline-step active">
              <span className="step-dot"></span>
              <span className="step-label">Order Placed</span>
            </div>
            <div className="timeline-step">
              <span className="step-dot"></span>
              <span className="step-label">Processing</span>
            </div>
            <div className="timeline-step">
              <span className="step-dot"></span>
              <span className="step-label">Shipped</span>
            </div>
          </div>
          <p className="redirect-note">Redirecting to your profile order history...</p>
          <button className="btn btn-primary" onClick={() => onNavigate('profile')}>
            Go to Profile Now
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart-page animate-fade-in">
        <div className="empty-cart-card">
          <ShoppingBag size={64} className="empty-cart-icon" />
          <h2>Your Cart is Empty</h2>
          <p>It looks like you haven't added any books to your shopping cart yet.</p>
          <button className="btn btn-primary btn-large" onClick={() => onNavigate('home')}>
            Browse Books
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page animate-fade-in">
      <h1 className="page-title">Shopping Cart</h1>
      
      {errorMsg && (
        <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
          {errorMsg}
        </div>
      )}

      <div className="cart-container">
        {/* Left Side: Items List */}
        <div className="cart-items-list">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-cover-wrapper" onClick={() => onNavigate('book-details', { id: item.id })}>
                {item.image ? (
                  <img src={item.image} alt={item.title} className="cart-item-cover" />
                ) : (
                  <div className="cart-item-fallback-cover">
                    <span>{item.title.substring(0, 2).toUpperCase()}</span>
                  </div>
                )}
              </div>

              <div className="cart-item-details">
                <h3 
                  className="cart-item-title" 
                  onClick={() => onNavigate('book-details', { id: item.id })}
                >
                  {item.title}
                </h3>
                <p className="cart-item-author">{item.author}</p>
                <p className="cart-item-category">{item.category}</p>
              </div>

              <div className="cart-item-price-qty-row">
                <div className="cart-item-unit-price">
                  <span className="label">Price</span>
                  <span className="val">${item.price.toFixed(2)}</span>
                </div>

                <div className="cart-item-quantity-control">
                  <span className="label">Quantity</span>
                  <div className="quantity-selector">
                    <button 
                      className="btn btn-icon qty-btn" 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <input 
                      type="number" 
                      value={item.quantity} 
                      onChange={(e) => handleQtyChange(item.id, e.target.value)}
                      className="quantity-input"
                      min="1"
                    />
                    <button 
                      className="btn btn-icon qty-btn" 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="cart-item-subtotal">
                  <span className="label">Total</span>
                  <span className="val">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </div>

              <button 
                className="btn btn-icon btn-danger remove-item-btn"
                onClick={() => removeFromCart(item.id)}
                title="Remove Item"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Right Side: Order Summary */}
        <div className="cart-summary-sidebar">
          <div className="summary-card">
            <h3 className="summary-title">Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping Fee</span>
              <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
            </div>
            
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${estimatedTax.toFixed(2)}</span>
            </div>

            {shippingFee > 0 && (
              <p className="shipping-promo">
                Add <strong>${(50 - cartTotal).toFixed(2)}</strong> more to get FREE shipping!
              </p>
            )}

            <div className="summary-divider"></div>

            <div className="summary-row grand-total-row">
              <span>Grand Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            <div className="summary-actions">
              {currentUser ? (
                <button className="btn btn-primary btn-large checkout-btn" onClick={handleCheckout}>
                  <CreditCard size={18} />
                  <span>Proceed to Checkout</span>
                </button>
              ) : (
                <div className="guest-checkout-prompt">
                  <p className="warning-text">You must be logged in to checkout.</p>
                  <button 
                    className="btn btn-primary btn-large checkout-btn" 
                    onClick={() => onNavigate('login', { redirect: 'cart' })}
                  >
                    <span>Sign In to Checkout</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
              <button className="btn btn-secondary btn-large continue-shopping-btn" onClick={() => onNavigate('home')}>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
