import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      question: 'How does book shipping work?',
      answer: 'We package all books in recycled cardboard boxes with protective covers. Shipping is FREE for orders above $50. Otherwise, there is a flat shipping fee of $4.99.'
    },
    {
      question: 'Can I write book reviews as a guest?',
      answer: 'Yes! Anyone can write reviews on our book details pages. You just need to enter your name and choose a star rating. If you are signed in, the form automatically pre-fills your registered name.'
    },
    {
      question: 'How do I edit or delete books in the catalog?',
      answer: 'Only administrators have catalog editing permissions. You can log in using the administrator email `admin@bookstore.com` and password `admin123` to access the Admin Inventory Panel from the navbar.'
    },
    {
      question: 'What is NovaBooks refund policy?',
      answer: 'We offer a 30-day money-back guarantee on all books. If your book arrives damaged or you are unsatisfied with the print quality, contact our concierge and we will arrange a replacement or refund immediately.'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-page animate-fade-in" style={{ padding: '1rem 0' }}>
      <h1 className="page-title">Frequently Asked Questions</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.05rem' }}>
        Have questions? We have answers. Find details on shipping, accounts, admin access, and policies below.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {faqs.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div
              key={idx}
              style={{
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--surface)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all var(--transition-fast)'
              }}
            >
              <button
                onClick={() => toggleFAQ(idx)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1.25rem 1.5rem',
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  fontWeight: '600',
                  fontSize: '1.05rem',
                  color: 'var(--text)'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <HelpCircle size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  {faq.question}
                </span>
                {isOpen ? <ChevronUp size={18} style={{ color: 'var(--text-muted)' }} /> : <ChevronDown size={18} style={{ color: 'var(--text-muted)' }} />}
              </button>

              {isOpen && (
                <div
                  style={{
                    padding: '0 1.5rem 1.5rem 2.75rem',
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    animation: 'fadeIn var(--transition-fast) forwards'
                  }}
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQ;
