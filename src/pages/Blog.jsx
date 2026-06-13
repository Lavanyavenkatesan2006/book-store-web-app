import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'Top 5 Astrophysics Books to Expand Your Horizons',
      summary: 'Explore the infinite expanse of the universe from the comfort of your reading chair. In this article, we round up the top physics and astronomy books of the year.',
      author: 'Dr. Elena Rostova',
      date: '2026-06-08',
      readTime: '5 min read',
      tag: 'Science'
    },
    {
      id: 2,
      title: 'The Art of Character Development in Modern Fiction',
      summary: 'How do writers craft characters that feel human and stay in your head for years? Marcus Vance shares his methodologies for forging depth in suspense narratives.',
      author: 'Marcus Vance',
      date: '2026-06-03',
      readTime: '7 min read',
      tag: 'Fiction'
    },
    {
      id: 3,
      title: 'Building Resilience in a Hyper-Connected Digital Age',
      summary: 'Struggling to focus? Olivia Hayes shares three neuroscience-backed exercises to reclaim your concentration and establish mindful reading routines.',
      author: 'Olivia Hayes',
      date: '2026-05-28',
      readTime: '4 min read',
      tag: 'Self-Help'
    }
  ];

  return (
    <div className="blog-page animate-fade-in" style={{ padding: '1rem 0' }}>
      <h1 className="page-title">Nova Blog</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.05rem' }}>
        Fresh ideas, author conversations, and literary news curated by our editorial desk.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {posts.map((post) => (
          <article
            key={post.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              padding: '2rem',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--surface)',
              boxShadow: 'var(--shadow-sm)',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', gap: '8px' }}>
              <span className="badge badge-shopper" style={{ textTransform: 'uppercase', fontSize: '0.7rem' }}>
                {post.tag}
              </span>
            </div>

            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', lineHeight: '1.25', letterSpacing: '-0.5px' }}>
              {post.title}
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
              {post.summary}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                borderTop: '1px solid var(--surface-alt)',
                paddingTop: '1rem',
                marginTop: '0.5rem',
                fontSize: '0.85rem',
                color: 'var(--text-muted)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <User size={14} /> By {post.author}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} /> {post.date}
                </span>
              </div>

              <button
                className="btn-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: 0 }}
                onClick={() => alert(`Reading "${post.title}"... (Feature coming soon!)`)}
              >
                <span>Read Article</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
