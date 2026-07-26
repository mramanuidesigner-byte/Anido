import React from 'react';
import { triggerWindowsDownload } from '../utils/adminStorage';

interface HeroProps {
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry }) => {
  return (
    <section id="home" className="section home-banner">
      {/* Background WebP Graphic */}
      <img
        src="/images/banner_bg.webp"
        alt="Marklab Banner BG"
        className="banner-bg-image"
      />

      {/* Floating 3D Vector Assets */}
      {/* Element 1: 3D Isometric Pathology Test Tube */}
      <img
        src="/3d_isometric_tube.svg"
        alt="3D Isometric Pathology Test Tube Icon"
        className="noti-icon"
      />

      {/* Element 2: Sparkle Vector */}
      <img
        src="/images/vector_1.svg"
        alt="Sparkle Vector"
        className="home-icon"
      />

      {/* Element 3: 3D DNA & HIPAA Security Glass Badge (Top Left) */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '5%',
          zIndex: 10,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(129, 140, 248, 0.35)',
          borderRadius: '50px',
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          animation: 'floatAnim 7s ease-in-out infinite',
        }}
        className="hero-float-badge desktop-only-float"
      >
        <span style={{ fontSize: '1.2rem' }}>🧬</span>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#a5b4fc', textTransform: 'uppercase', letterSpacing: '0.04em' }}>HIPAA Certified</div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff' }}>256-Bit Encrypted Data</div>
        </div>
      </div>

      {/* Element 4: 3D Speed & Report Analytics Glass Card (Bottom Left) */}
      <div
        style={{
          position: 'absolute',
          bottom: '24%',
          left: '6%',
          zIndex: 10,
          backgroundColor: 'rgba(15, 23, 42, 0.82)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(16, 185, 129, 0.35)',
          borderRadius: '20px',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
          animation: 'floatAnim 5.5s ease-in-out infinite reverse',
        }}
        className="hero-float-badge desktop-only-float"
      >
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '12px',
            background: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.1rem',
          }}
        >
          ⚡
        </div>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.04em' }}>70% Faster TAT</div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff' }}>Instant Report Dispatch</div>
        </div>
      </div>

      {/* Element 5: 3D WhatsApp API Integration Pill (Top Right) */}
      <div
        style={{
          position: 'absolute',
          top: '22%',
          right: '6%',
          zIndex: 10,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(59, 130, 246, 0.35)',
          borderRadius: '50px',
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 16px 36px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          animation: 'floatAnim 6.5s ease-in-out infinite',
        }}
        className="hero-float-badge desktop-only-float"
      >
        <span style={{ fontSize: '1.1rem', color: '#25D366' }}>💬</span>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.04em' }}>WhatsApp API</div>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff' }}>QR-Coded PDF Direct</div>
        </div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="banner-wrap v1">
          <div style={{ marginBottom: '20px' }}>
            <span className="eyebrow-badge eyebrow-badge-dark">
              ✨ 99.9% Offline-Ready Pathology Automation
            </span>
          </div>

          <h1 className="banner-title">
            India’s Most <span className="itlic">Elegant & Fast</span> Pathology Lab Software
          </h1>

          <p className="banner-short-text home">
            Boost your lab’s daily speed by 70%, deliver instant WhatsApp reports, and manage billing & inventory effortlessly with Apple-inspired UI.
          </p>

          <div className="footer-btn-wrap hero-btn-wrap" style={{ gap: '16px', flexWrap: 'wrap' }}>
            {/* Windows Download Button (Left Side) */}
            <button
              className="download-windows-btn"
              onClick={triggerWindowsDownload}
            >
              <svg width="22" height="22" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 12.402L35.812 7.531V41.777H0V12.402ZM35.812 46.223V80.469L0 75.598V46.223H35.812ZM40.672 6.871L88 0V41.777H40.672V6.871ZM88 46.223L40.672 81.129V46.223H88Z" fill="white" />
              </svg>
              <span>Download for windows</span>
            </button>

            {/* Book Free Live Demo Button */}
            <button
              className="primary primary-hero-blue"
              onClick={onOpenInquiry}
            >
              <div className="primary-button-wrapper">
                <div className="primary-btn-wrap">
                  <span className="primary-button-text">Book Free Live Demo</span>
                  <span className="primary-button-text">Book Free Live Demo</span>
                </div>
                <div className="primary-icon-wrap white-icon">
                  <img
                    src="/images/arrow-up-right__1.svg"
                    alt="Arrow"
                    className="primary-button-icon"
                  />
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
