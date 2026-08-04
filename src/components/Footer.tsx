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
        <div
          className="footer-top-flex reveal-stagger"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '40px',
            paddingBottom: '40px',
          }}
        >
          {/* Brand Info & Newsletter */}
          <div className="footer-brand-col reveal-left" style={{ maxWidth: '420px' }}>
            <a href="#home" className="site-logo-link" style={{ marginBottom: '16px', display: 'inline-block', textDecoration: 'none' }}>
              <img src="/anido_logo.png" alt="ANIDO Logo" style={{ height: '36px', width: 'auto', display: 'block' }} />
            </a>
            <p style={{ color: '#a2a3b1', marginBottom: '24px', lineHeight: '1.6', fontSize: '0.94rem' }}>
              ANIDO is India’s Most Fast & Elegant Pathology Lab Software. Boost your daily speed by 70% with offline-ready automation & instant WhatsApp reporting.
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

          {/* Essential Quick Links */}
          <div className="footer-links-col reveal-up delay-1" style={{ display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
            <div>
              <p className="footer-nav-title v2" style={{ marginBottom: '16px' }}>Quick Navigation</p>
              <div className="footer-navber" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a href="#home" className="footer-text-link">Home</a>
                <a href="#about" className="footer-text-link">Target Benefits</a>
                <a href="#services" className="footer-text-link">Key Metrics</a>
                <a href="#works" className="footer-text-link">Core Features</a>
                <a href="#faq" className="footer-text-link">FAQs</a>
              </div>
            </div>

            <div>
              <p className="footer-nav-title v2" style={{ marginBottom: '16px' }}>Quick Links</p>
              <div className="footer-navber" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a href="#contact" className="footer-text-link">Book Live Demo</a>
                <a href="#home" className="footer-text-link">Download for Windows</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          className="footer-bottom-flex reveal-up delay-2"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            fontSize: '0.9rem',
            color: '#a2a3b1',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>© {new Date().getFullYear()} ANIDO.in. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <a href="#home" className="footer-text-link">Privacy Policy</a>
            <a href="#home" className="footer-text-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
