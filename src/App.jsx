import React, { useState } from 'react';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { BookProvider } from './context/BookContext';
import { CartProvider } from './context/CartContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import BookDetails from './pages/BookDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import About from './pages/About';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import FAQ from './pages/FAQ';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageParams, setPageParams] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const navigateTo = (page, params = null) => {
    setCurrentPage(page);
    setPageParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            onNavigate={navigateTo}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        );
      case 'book-details':
        return <BookDetails params={pageParams} onNavigate={navigateTo} />;
      case 'cart':
        return <Cart onNavigate={navigateTo} />;
      case 'login':
        return <Login onNavigate={navigateTo} params={pageParams} />;
      case 'signup':
        return <Signup onNavigate={navigateTo} params={pageParams} />;
      case 'profile':
        return <Profile onNavigate={navigateTo} />;
      case 'admin':
        return <Admin onNavigate={navigateTo} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'blog':
        return <Blog />;
      case 'faq':
        return <FAQ />;
      default:
        return (
          <Home
            onNavigate={navigateTo}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        );
    }
  };

  return (
    <div className="main-layout">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <main className="container">{renderPage()}</main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BookProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </BookProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
