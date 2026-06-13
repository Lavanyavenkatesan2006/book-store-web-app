import React, { useState } from 'react';
import { useBooks } from '../context/BookContext';
import { useAuth } from '../context/AuthContext';
import { Shield, Plus, Edit2, Trash2, X, Star } from 'lucide-react';

const Admin = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { books, addBook, editBook, deleteBook } = useBooks();

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>You must be an administrator to view this page.</p>
        <button className="btn btn-primary" onClick={() => onNavigate('home')}>
          Return to Browse
        </button>
      </div>
    );
  }

  // Form states
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Fiction');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('4.5');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [featured, setFeatured] = useState(false);
  const [latest, setLatest] = useState(false);
  
  const [successMsg, setSuccessMsg] = useState('');

  const categories = ['Fiction', 'Science', 'Technology', 'Biography', 'Self-Help'];

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setAuthor('');
    setCategory('Fiction');
    setPrice('');
    setRating('4.5');
    setDescription('');
    setImage('');
    setFeatured(false);
    setLatest(false);
  };

  const handleEditClick = (book) => {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setCategory(book.category);
    setPrice(book.price.toString());
    setRating(book.rating.toString());
    setDescription(book.description);
    setImage(book.image || '');
    setFeatured(book.featured || false);
    setLatest(book.latest || false);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookData = {
      title,
      author,
      category,
      price: parseFloat(price) || 0,
      rating: parseFloat(rating) || 5,
      description,
      image: image.trim() || null,
      featured,
      latest
    };

    if (editingId) {
      editBook(editingId, bookData);
      setSuccessMsg('Book updated successfully!');
    } else {
      addBook(bookData);
      setSuccessMsg('New book added successfully!');
    }

    resetForm();
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteBook(id);
      setSuccessMsg('Book deleted successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  return (
    <div className="admin-page animate-fade-in">
      <div className="admin-header">
        <Shield className="admin-header-icon" size={24} />
        <h1>Admin Inventory Manager</h1>
      </div>

      {successMsg && <div className="alert alert-success animate-slide-up">{successMsg}</div>}

      <div className="admin-grid">
        {/* Form Column */}
        <div className="admin-form-container">
          <div className="card form-card">
            <h3>{editingId ? 'Edit Book Details' : 'Add New Book'}</h3>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label htmlFor="book-title">Book Title</label>
                <input
                  type="text"
                  id="book-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. The Quantum Age"
                  required
                />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="book-author">Author</label>
                  <input
                    type="text"
                    id="book-author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Isaac Newton"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="book-category">Category</label>
                  <select
                    id="book-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="book-price">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    id="book-price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 19.99"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="book-rating">Rating (1.0 to 5.0)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    id="book-rating"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    placeholder="e.g. 4.5"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="book-image">Cover Image URL (Optional)</label>
                <input
                  type="text"
                  id="book-image"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="e.g. URL (leaves blank for auto CSS cover)"
                />
              </div>

              <div className="form-group">
                <label htmlFor="book-desc">Synopsis / Description</label>
                <textarea
                  id="book-desc"
                  rows="4"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarize the book plot or information..."
                  required
                ></textarea>
              </div>

              <div className="form-checkbox-row">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                  />
                  <span className="checkbox-label">Feature on Homepage</span>
                </label>

                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    checked={latest}
                    onChange={(e) => setLatest(e.target.checked)}
                  />
                  <span className="checkbox-label">Mark as New Arrival</span>
                </label>
              </div>

              <div className="form-actions-row">
                <button type="submit" className="btn btn-primary submit-btn">
                  {editingId ? <Edit2 size={16} /> : <Plus size={16} />}
                  <span>{editingId ? 'Update Book' : 'Add Book to Catalog'}</span>
                </button>

                {editingId && (
                  <button type="button" className="btn btn-secondary cancel-btn" onClick={resetForm}>
                    <X size={16} />
                    <span>Cancel</span>
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Inventory Table Column */}
        <div className="admin-inventory-container">
          <div className="inventory-card">
            <h3>Current Catalog Inventory ({books.length})</h3>
            <div className="table-wrapper">
              <table className="inventory-table">
                <thead>
                  <tr>
                    <th>Cover</th>
                    <th>Title / Author</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Rating</th>
                    <th>Promo</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.id}>
                      <td>
                        <div className="inventory-cover-preview">
                          {book.image ? (
                            <img src={book.image} alt="" className="table-preview-img" />
                          ) : (
                            <div className="table-preview-fallback">
                              <span>CSS</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="table-title-author">
                          <strong title={book.title}>{book.title}</strong>
                          <span>{book.author}</span>
                        </div>
                      </td>
                      <td>
                        <span className="table-category-tag">{book.category}</span>
                      </td>
                      <td>
                        <strong>${book.price.toFixed(2)}</strong>
                      </td>
                      <td>
                        <div className="table-rating" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Star size={12} className="star-filled" style={{ fill: 'var(--star-color)', color: 'var(--star-color)' }} />
                          <span>{book.rating.toFixed(1)}</span>
                        </div>
                      </td>
                      <td>
                        <div className="promo-tags">
                          {book.featured && <span className="tag-promo featured" title="Featured">F</span>}
                          {book.latest && <span className="tag-promo latest" title="Latest">N</span>}
                        </div>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-icon btn-secondary table-action-btn"
                            onClick={() => handleEditClick(book)}
                            title="Edit Book"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            className="btn btn-icon btn-danger table-action-btn"
                            onClick={() => handleDelete(book.id, book.title)}
                            title="Delete Book"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
