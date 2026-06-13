import React from 'react';
import { BookOpen } from 'lucide-react';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand" onClick={() => onNavigate('home')}>
          <BookOpen className="brand-icon" size={20} />
          <span className="brand-text">NovaBooks</span>
        </div>
        <p className="footer-text">
          &copy; {new Date().getFullYear()} NovaBooks. Crafted with passion. All rights reserved.
        </p>
        <div className="footer-links">
          <button className="btn-link" onClick={() => onNavigate('home')}>Browse Catalog</button>
          <button className="btn-link" onClick={() => onNavigate('profile')}>My Profile</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
