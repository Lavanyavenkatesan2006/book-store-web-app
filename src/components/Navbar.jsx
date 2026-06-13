import React from 'react';
import { Sun, Moon, ShoppingCart, User, Search, BookOpen, Settings } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ currentPage, onNavigate, searchQuery, setSearchQuery }) => {
  const { theme, toggleTheme } = useTheme();
  const { cartCount } = useCart();
  const { currentUser } = useAuth();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (currentPage !== 'home') {
      onNavigate('home');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => { setSearchQuery(''); onNavigate('home'); }}>
          <BookOpen className="brand-icon" size={24} />
          <span className="brand-text">NovaBooks</span>
        </div>

        <div className="navbar-search-container">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="navbar-search-input"
          />
        </div>

        <div className="navbar-actions">
          <button
            className="btn btn-icon theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button
            className={`btn navbar-nav-item ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => { setSearchQuery(''); onNavigate('home'); }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span>Home</span>
          </button>

          <button
            className={`btn navbar-nav-item desktop-only ${currentPage === 'about' ? 'active' : ''}`}
            onClick={() => onNavigate('about')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span>About</span>
          </button>

          <button
            className={`btn navbar-nav-item desktop-only ${currentPage === 'blog' ? 'active' : ''}`}
            onClick={() => onNavigate('blog')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span>Blog</span>
          </button>

          <button
            className={`btn navbar-nav-item desktop-only ${currentPage === 'faq' ? 'active' : ''}`}
            onClick={() => onNavigate('faq')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span>FAQ</span>
          </button>

          <button
            className={`btn navbar-nav-item desktop-only ${currentPage === 'contact' ? 'active' : ''}`}
            onClick={() => onNavigate('contact')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <span>Contact</span>
          </button>

          {currentUser?.role === 'admin' && (
            <button
              className={`btn navbar-nav-item admin-nav-btn ${currentPage === 'admin' ? 'active' : ''}`}
              onClick={() => onNavigate('admin')}
              title="Admin Panel"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Settings size={18} />
              <span>Admin</span>
            </button>
          )}

          <button
            className={`btn navbar-nav-item ${currentPage === 'cart' ? 'active' : ''}`}
            onClick={() => onNavigate('cart')}
            title="Shopping Cart"
            style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <ShoppingCart size={18} />
            <span>Cart</span>
            {cartCount > 0 && <span className="cart-badge" style={{ top: '-4px', right: '-6px' }}>{cartCount}</span>}
          </button>

          {currentUser ? (
            <button
              className={`btn navbar-nav-item ${currentPage === 'profile' ? 'active' : ''}`}
              onClick={() => onNavigate('profile')}
              title={`Profile: ${currentUser.name}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <div className="user-avatar" style={{ width: '20px', height: '20px', fontSize: '0.65rem' }}>
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <span>Profile</span>
            </button>
          ) : (
            <button
              className={`btn navbar-nav-item ${currentPage === 'login' ? 'active' : ''}`}
              onClick={() => onNavigate('login')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <User size={18} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
