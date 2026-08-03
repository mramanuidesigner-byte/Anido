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
        <div style={{
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          backgroundColor: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 14px rgba(37, 211, 102, 0.55)',
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M18.403 5.586A9.941 9.941 0 0012.046 3C6.544 3 2.073 7.471 2.071 12.974c0 1.76.46 3.477 1.332 4.99L2 22l4.143-1.348a9.92 9.92 0 004.898 1.296h.005c5.501 0 9.973-4.471 9.975-9.975 0-2.666-1.038-5.172-2.618-6.987zM12.046 20.264h-.004a8.257 8.257 0 01-4.213-1.157l-.302-.18-2.46.801.815-2.399-.197-.314a8.232 8.232 0 01-1.264-4.341c.002-4.56 3.712-8.271 8.275-8.271 2.209 0 4.286.861 5.848 2.426a8.214 8.214 0 012.422 5.848c-.002 4.56-3.712 8.271-8.273 8.271zm4.535-6.196c-.248-.125-1.472-.726-1.7-.809-.228-.083-.394-.125-.56.125-.166.249-.643.809-.788.975-.145.166-.29.187-.539.062-.249-.125-1.052-.388-2.003-1.237-.74-.66-1.24-1.475-1.385-1.724-.145-.249-.015-.384.109-.508.112-.112.249-.29.373-.435.124-.145.166-.249.249-.415.083-.166.042-.311-.021-.435-.062-.125-.56-1.349-.767-1.847-.202-.486-.407-.42-.56-.428l-.477-.008c-.166 0-.435.062-.663.311-.228.249-.871.851-.871 2.075 0 1.224.892 2.407 1.017 2.573.125.166 1.756 2.681 4.254 3.76.594.257 1.058.41 1.42.526.597.19 1.14.163 1.57.099.479-.071 1.472-.602 1.679-1.183.208-.581.208-1.079.145-1.183-.062-.104-.228-.166-.477-.291z" fill="#FFFFFF"/>
          </svg>
        </div>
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
