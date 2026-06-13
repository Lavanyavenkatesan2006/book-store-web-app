import React, { useState } from 'react';
import { useBooks } from '../context/BookContext';
import BookCard from '../components/BookCard';
import { SlidersHorizontal, BookOpen } from 'lucide-react';

const Home = ({ onNavigate, searchQuery, setSearchQuery }) => {
  const { books } = useBooks();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Fiction', 'Science', 'Technology', 'Biography', 'Self-Help'];

  // Filter books by search query and category
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredBooks = filteredBooks.filter((book) => book.featured);
  const latestBooks = filteredBooks.filter((book) => book.latest);

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Expand Your Mind, <br />One Page at a Time.</h1>
          <p className="hero-subtitle">
            Explore a handpicked collection of masterpieces written by world-class authors, spanning science, technology, biography, and fiction.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-large" onClick={() => setSelectedCategory('All')}>
              Explore Catalog
            </button>
          </div>
        </div>
        <div className="hero-decoration-wrapper">
          <div className="hero-decoration-grid">
            <div className="deco-card card-1">
              <div className="deco-card-spine"></div>
              <div className="deco-card-text">Nova</div>
            </div>
            <div className="deco-card card-2">
              <div className="deco-card-spine"></div>
              <div className="deco-card-text">Cosmos</div>
            </div>
            <div className="deco-card card-3">
              <div className="deco-card-spine"></div>
              <div className="deco-card-text">Space</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Category Row */}
      <section className="catalog-filters-section">
        <div className="section-header-row">
          <div className="section-title-wrapper">
            <SlidersHorizontal size={20} className="header-icon" />
            <h2 className="section-title">Browse Categories</h2>
          </div>
        </div>
        <div className="category-tabs-container">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-tab-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Main Showcase / Book Grid */}
      <section className="books-grid-section">
        {filteredBooks.length > 0 ? (
          <>
            {/* Featured Section (if no query / category active and featured exists) */}
            {selectedCategory === 'All' && searchQuery === '' && featuredBooks.length > 0 && (
              <div className="book-showcase-group">
                <h3 className="group-title">Featured Masterpieces</h3>
                <div className="books-grid">
                  {featuredBooks.map((book) => (
                    <BookCard key={book.id} book={book} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            )}

            {/* Latest Section (if no query / category active and latest exists) */}
            {selectedCategory === 'All' && searchQuery === '' && latestBooks.length > 0 && (
              <div className="book-showcase-group" style={{ marginTop: '3.5rem' }}>
                <h3 className="group-title">New Arrivals</h3>
                <div className="books-grid">
                  {latestBooks.map((book) => (
                    <BookCard key={book.id} book={book} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            )}

            {/* General Grid for search/category filters */}
            {(selectedCategory !== 'All' || searchQuery !== '') && (
              <div className="book-showcase-group">
                <h3 className="group-title">
                  {selectedCategory !== 'All' ? `${selectedCategory} Books` : 'Search Results'} ({filteredBooks.length})
                </h3>
                <div className="books-grid">
                  {filteredBooks.map((book) => (
                    <BookCard key={book.id} book={book} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <BookOpen size={64} className="empty-state-icon" />
            <h3>No Books Found</h3>
            <p>We couldn't find any books matching "{searchQuery}" in category "{selectedCategory}".</p>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
