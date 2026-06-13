import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="contact-page animate-fade-in" style={{ padding: '1rem 0' }}>
      <h1 className="page-title">Contact Us</h1>
      
      <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', marginTop: '1.5rem' }}>
        {/* CSS grid media query override */}
        <style dangerouslySetInnerHTML={{__html: `
          @media (min-width: 768px) {
            .contact-grid { grid-template-columns: 0.8fr 1.2fr !important; }
          }
        `}} />

        {/* Info Column */}
        <div className="contact-info" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Have a question about an order, feedback on a review, or need assistance selecting a book? Reach out and our reading concierge team will reply within 24 hours.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--surface-alt)', display: 'flex', alignItems: 'center', justify: 'center', color: 'var(--primary)' }}>
                <Mail size={18} />
              </div>
              <div>
                <h4 style={{ fontWeight: '600' }}>Email Us</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>support@novabooks.com</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--surface-alt)', display: 'flex', alignItems: 'center', justify: 'center', color: 'var(--primary)' }}>
                <Phone size={18} />
              </div>
              <div>
                <h4 style={{ fontWeight: '600' }}>Call Us</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>+1 (800) 555-READ</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--surface-alt)', display: 'flex', alignItems: 'center', justify: 'center', color: 'var(--primary)' }}>
                <MapPin size={18} />
              </div>
              <div>
                <h4 style={{ fontWeight: '600' }}>Visit HQ</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>451 Fahrenheit Lane, NY 10001</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="contact-form-card" style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
          {submitted ? (
            <div className="alert alert-success animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '2rem', textAlign: 'center' }}>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. We will get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  type="email"
                  id="contact-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-msg">Message</label>
                <textarea
                  id="contact-msg"
                  rows="5"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you today?"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                <Send size={16} />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
