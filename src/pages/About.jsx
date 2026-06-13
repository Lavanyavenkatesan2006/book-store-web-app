import React from 'react';
import { BookOpen, Award, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page animate-fade-in" style={{ padding: '1rem 0' }}>
      <section className="about-hero" style={{ textAlign: 'center', padding: '3rem 1.5rem', background: 'var(--surface-alt)', borderRadius: 'var(--radius-lg)', marginBottom: '3rem' }}>
        <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '800' }}>About NovaBooks</h1>
        <p className="hero-subtitle" style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-muted)', lineHeight: '1.6' }}>
          We believe books are gates to infinite worlds. NovaBooks is a modern reading ecosystem designed for bibliophiles, students, and thinkers alike.
        </p>
      </section>

      <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        <div className="card" style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', boxShadow: 'var(--shadow-sm)' }}>
          <BookOpen size={32} style={{ color: 'var(--primary)', marginBottom: '1.25rem' }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: '700' }}>Our Mission</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            To cultivate a globally accessible haven for readers, providing curated titles from independent publishers, elite authors, and historic archives.
          </p>
        </div>

        <div className="card" style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', boxShadow: 'var(--shadow-sm)' }}>
          <Users size={32} style={{ color: 'var(--primary)', marginBottom: '1.25rem' }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: '700' }}>Our Community</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            Connecting millions of curious minds. We host virtual book clubs, interactive author meetups, and open forums to spark dialogue and reviews.
          </p>
        </div>

        <div className="card" style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--surface)', boxShadow: 'var(--shadow-sm)' }}>
          <Award size={32} style={{ color: 'var(--primary)', marginBottom: '1.25rem' }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: '700' }}>Our Quality</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            We hand-select every edition in our catalog, verifying paper bindings, graphic translations, and print standards to ensure premium longevity.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
