import React, { useState } from 'react';
import { addInquiry } from '../utils/adminStorage';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      addInquiry({
        name: 'Newsletter Subscriber',
        phone: email,
        company: 'Subscribed via Footer',
        message: `Newsletter demo inquiry from email: ${email}`,
        source: 'Newsletter',
      });
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <div className="footer-top-grid responsive-4col-grid">
          {/* Brand Info & Newsletter */}
          <div className="footer-brand-col">
            <a href="#home" className="site-logo-link" style={{ marginBottom: '20px', display: 'inline-block', textDecoration: 'none' }}>
              <img src="/anido_logo.png" alt="ANIDO Logo" style={{ height: '38px', width: 'auto', display: 'block' }} />
            </a>
            <p style={{ color: '#a2a3b1', marginBottom: '24px', maxWidth: '340px', lineHeight: '1.6', fontSize: '0.95rem' }}>
              ANIDO is India’s Most Elegant & Fast Pathology Lab Software. Boost lab daily speed by 70%, deliver instant WhatsApp reports, and manage billing & inventory effortlessly.
            </p>

            <form onSubmit={handleSubscribe} className="footer-newsletter-form">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#edf2ff',
                  borderRadius: '70px',
                  padding: '4px 4px 4px 20px',
                  maxWidth: '360px',
                }}
              >
                <input
                  type="email"
                  placeholder="Enter work email for demo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    width: '100%',
                    fontSize: '0.92rem',
                    color: '#202342',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: '#4555fd',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                  aria-label="Subscribe"
                >
                  <img
                    src="/images/arrow-up-right-white.svg"
                    alt="Arrow"
                    style={{ width: '14px', height: '14px' }}
                  />
                </button>
              </div>
            </form>
            {subscribed && (
              <p style={{ color: '#4cd964', fontSize: '0.88rem', marginTop: '10px', fontWeight: 600 }}>
                Thank you! Our ANIDO Pathology specialist will contact you shortly.
              </p>
            )}
          </div>

          {/* Main Links */}
          <div>
            <p className="footer-nav-title v2">Navigation</p>
            <div className="footer-navber">
              <a href="#home" className="footer-text-link">Home</a>
              <a href="#about" className="footer-text-link">Target Benefits</a>
              <a href="#services" className="footer-text-link">Key Facts & USPs</a>
              <a href="#works" className="footer-text-link">Core Features</a>
              <a href="#faq" className="footer-text-link">FAQs</a>
              <a href="#admin" className="footer-text-link" style={{ color: '#60a5fa', fontWeight: 700 }}>👑 Admin Portal</a>
            </div>
          </div>

          {/* Core Modules Links */}
          <div>
            <p className="footer-nav-title v2">Core Modules</p>
            <div className="footer-navber">
              <a href="#works" className="footer-text-link">Glassmorphism UI</a>
              <a href="#works" className="footer-text-link">Smart Test Reporting</a>
              <a href="#works" className="footer-text-link">WhatsApp & SMS Dispatch</a>
              <a href="#works" className="footer-text-link">Doctor Commission Tracker</a>
              <a href="#works" className="footer-text-link">Reagent Inventory</a>
            </div>
          </div>

          {/* USPs & Features Links */}
          <div>
            <p className="footer-nav-title v2">USPs</p>
            <div className="footer-navber">
              <a href="#services" className="footer-text-link">99.9% Offline-Ready</a>
              <a href="#services" className="footer-text-link">70% Faster TAT</a>
              <a href="#services" className="footer-text-link">Barcode Sample Tracking</a>
              <a href="#services" className="footer-text-link">HIPAA & Encrypted Security</a>
              <a href="#services" className="footer-text-link">Auto-Backup & Sync</a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '32px',
            marginTop: '60px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            fontSize: '0.9rem',
            color: '#a2a3b1',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>© {new Date().getFullYear()} ANIDO.in. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <a href="#home" className="footer-text-link">Privacy Policy</a>
            <a href="#home" className="footer-text-link">Terms of Service</a>
            <a href="#home" className="footer-text-link">Cookies Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
