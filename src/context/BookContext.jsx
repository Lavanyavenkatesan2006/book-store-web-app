import React, { createContext, useContext, useState, useEffect } from 'react';

// Import local cover images
import whisperingShadows from '../assets/covers/whispering_shadows.png';
import chroniclesCosmos from '../assets/covers/chronicles_cosmos.png';
import architecturesTomorrow from '../assets/covers/architectures_tomorrow.png';
import unchartedPaths from '../assets/covers/uncharted_paths.png';
import echoEmpires from '../assets/covers/echo_empires.png';
import mindMatter from '../assets/covers/mind_matter.png';

const BookContext = createContext();

const initialBooks = [
  {
    id: '1',
    title: 'The Whispering Shadows',
    author: 'Marcus Vance',
    price: 14.99,
    rating: 4.8,
    category: 'Fiction',
    image: whisperingShadows,
    featured: true,
    latest: false,
    description: 'A gripping mystery set in an old coastal town where secrets are buried deep. When an unexplained artifact surfaces, a retired investigator is drawn into a web of ancient lies, family drama, and whispering shadows that refuse to stay hidden.',
    reviews: [
      { id: 1, user: 'Devin K.', rating: 5, comment: "Absolutely breathtaking suspense! Couldn't put it down." },
      { id: 2, user: 'Sasha M.', rating: 4, comment: 'A masterful narrative with perfect pacing.' }
    ]
  },
  {
    id: '2',
    title: 'Chronicles of the Cosmos',
    author: 'Dr. Elena Rostova',
    price: 19.99,
    rating: 4.9,
    category: 'Science',
    image: chroniclesCosmos,
    featured: true,
    latest: true,
    description: 'An awe-inspiring journey through the birth, evolution, and final destiny of our universe. From quantum foam to supermassive black holes, Dr. Rostova simplifies complex astrophysics into an elegant story of cosmic exploration.',
    reviews: [
      { id: 1, user: 'Neil G.', rating: 5, comment: 'Captures the beauty of science beautifully. Highly recommended.' },
      { id: 2, user: 'Albert P.', rating: 5, comment: 'Must read for any aspiring astronomer.' }
    ]
  },
  {
    id: '3',
    title: 'Architectures of Tomorrow',
    author: 'Kaelen Finch',
    price: 24.99,
    rating: 4.5,
    category: 'Technology',
    image: architecturesTomorrow,
    featured: false,
    latest: true,
    description: 'How artificial intelligence and quantum computing are redefining software development and systemic architectures. Discover the design patterns, methodologies, and ethical dilemmas that will guide software engineers in the coming decade.',
    reviews: [
      { id: 1, user: 'Grace H.', rating: 4, comment: 'A futuristic look into tech architectures.' },
      { id: 2, user: 'Linus T.', rating: 5, comment: 'Very practical and eye-opening.' }
    ]
  },
  {
    id: '4',
    title: 'Uncharted Paths',
    author: 'Sarah Jenkins',
    price: 16.50,
    rating: 4.7,
    category: 'Biography',
    image: unchartedPaths,
    featured: false,
    latest: false,
    description: 'The raw, inspiring memoir of Sarah Jenkins, who spent three decades mapping undocumented rain forests and forging ties with isolated tribes. A story of resilience, environmental activism, and self-discovery.',
    reviews: [
      { id: 1, user: 'David A.', rating: 5, comment: "Inspiring beyond words. Sarah's courage is contagious." },
      { id: 2, user: 'Emma W.', rating: 4, comment: 'A beautifully written journey of a brave soul.' }
    ]
  },
  {
    id: '5',
    title: 'The Echo of Empires',
    author: 'Lord Alistair Sterling',
    price: 18.99,
    rating: 4.6,
    category: 'History',
    image: echoEmpires,
    featured: true,
    latest: false,
    description: "A comprehensive history of the rise and fall of the world's greatest empires, examining the economic, political, and cultural echoes that continue to shape international relations and societies today.",
    reviews: [
      { id: 1, user: 'Winston C.', rating: 5, comment: 'Brilliant and comprehensive overview.' },
      { id: 2, user: 'Gibbon E.', rating: 4, comment: 'Brings history to life through character stories.' }
    ]
  },
  {
    id: '6',
    title: 'Mind Over Matter',
    author: 'Olivia Hayes',
    price: 12.99,
    rating: 4.4,
    category: 'Self-Help',
    image: mindMatter,
    featured: false,
    latest: true,
    description: 'Practical techniques to reframe negative thought cycles, develop cognitive resilience, and build daily habits that align with your deepest life goals. Olivia Hayes shares actionable advice backed by modern behavioral science.',
    reviews: [
      { id: 1, user: 'Marcus A.', rating: 4, comment: 'Highly actionable and life-changing.' },
      { id: 2, user: 'Seneca L.', rating: 5, comment: 'Easy to read and apply in daily life.' }
    ]
  }
];

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('books_catalog');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) return parsed;
      } catch (e) {
        console.error('Failed to parse books catalog:', e);
      }
    }
    return initialBooks;
  });

  useEffect(() => {
    localStorage.setItem('books_catalog', JSON.stringify(books));
  }, [books]);

  const addBook = (bookData) => {
    const newBook = {
      ...bookData,
      id: Date.now().toString(),
      price: parseFloat(bookData.price) || 0.00,
      rating: parseFloat(bookData.rating) || 5.0,
      reviews: bookData.reviews || [],
      featured: bookData.featured || false,
      latest: bookData.latest || false
    };
    setBooks((prev) => [newBook, ...prev]);
    return newBook;
  };

  const editBook = (id, updatedData) => {
    setBooks((prev) =>
      prev.map((book) => {
        if (book.id === id) {
          return {
            ...book,
            ...updatedData,
            price: parseFloat(updatedData.price) || book.price,
            rating: parseFloat(updatedData.rating) || book.rating
          };
        }
        return book;
      })
    );
  };

  const deleteBook = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  const addReview = (bookId, review) => {
    const newReview = {
      id: Date.now(),
      user: review.user || 'Anonymous',
      rating: parseInt(review.rating) || 5,
      comment: review.comment || ''
    };
    
    setBooks((prev) =>
      prev.map((book) => {
        if (book.id === bookId) {
          const updatedReviews = [newReview, ...(book.reviews || [])];
          const avgRating = parseFloat(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1)
          );
          return {
            ...book,
            reviews: updatedReviews,
            rating: avgRating
          };
        }
        return book;
      })
    );
  };

  return (
    <BookContext.Provider value={{ books, addBook, editBook, deleteBook, addReview }}>
      {children}
    </BookContext.Provider>
  );
};

export const useBooks = () => useContext(BookContext);
