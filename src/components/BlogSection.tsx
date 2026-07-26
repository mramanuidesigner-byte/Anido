import React from 'react';

const POSTS = [
  {
    id: 1,
    title: 'How WhatsApp PDF Reports Can Double Patient Retention in 2026',
    category: 'Pathology Tech',
    date: 'Jul 20, 2026',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: '5 Ways to Prevent Reagent Wastage & Stock Expiry in Diagnostic Centers',
    category: 'Inventory Control',
    date: 'Jul 12, 2026',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Why Offline-First Architecture is Critical for Indian Pathology Labs',
    category: 'Software Security',
    date: 'Jun 28, 2026',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
  },
];

export const BlogSection: React.FC = () => {
  return (
    <section className="section" id="blog" style={{ backgroundColor: '#ffffff' }}>
      <div className="container">
        <div className="banner-wrap v1" style={{ marginBottom: '48px', textAlign: 'center' }}>
          <h2 className="section-title" style={{ fontSize: '3.2rem' }}>
            Read <span className="itlic">articles</span> & Lab Growth Guides
          </h2>
          <p className="banner-short-text dark" style={{ marginTop: '8px' }}>
            Insights, best practices, and technology guides for modern pathology lab owners.
          </p>
        </div>

        <div className="blog-items-wrapper home" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {POSTS.map((post) => (
            <div className="project-wrap" key={post.id} style={{ border: '1px solid rgba(11, 13, 33, 0.08)' }}>
              <div style={{ overflow: 'hidden', height: '220px' }}>
                <img src={post.image} alt={post.title} className="project-image" style={{ height: '100%' }} />
              </div>
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', fontSize: '0.85rem' }}>
                  <span style={{ color: '#4555fd', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {post.category}
                  </span>
                  <span style={{ color: '#a2a3b1' }}>{post.date}</span>
                </div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#202342', lineHeight: '1.4', marginBottom: '16px' }}>
                  {post.title}
                </h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4555fd', fontWeight: 700, fontSize: '0.95rem' }}>
                  <span>Read Article</span>
                  <img
                    src="/images/arrow-up-right__1.svg"
                    alt="Arrow"
                    style={{ width: '14px', height: '14px' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
