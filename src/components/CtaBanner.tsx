import React from 'react';
import { Download, Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { triggerWindowsDownload } from '../utils/adminStorage';

interface CtaBannerProps {
  onOpenInquiry: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenInquiry }) => {
  return (
    <section className="section" style={{ padding: '0 0 100px' }}>
      <div className="container">
        <div
          className="cta-banner-card reveal-scale"
          style={{
            background: 'linear-gradient(135deg, #0b0d21 0%, #191c42 45%, #3b4afd 100%)',
            borderRadius: '44px',
            padding: '100px 48px',
            textAlign: 'center',
            color: '#ffffff',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 30px 80px rgba(11, 13, 33, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
          }}
        >
          {/* Ambient Radial Mesh Orbs */}
          <div
            style={{
              position: 'absolute',
              top: '-30%',
              left: '-10%',
              width: '500px',
              height: '500px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(69, 85, 253, 0.45) 0%, transparent 70%)',
              pointerEvents: 'none',
              filter: 'blur(40px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-30%',
              right: '-10%',
              width: '500px',
              height: '500px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(159, 182, 255, 0.35) 0%, transparent 70%)',
              pointerEvents: 'none',
              filter: 'blur(40px)',
            }}
          />

          <div style={{ maxWidth: '780px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
            {/* Top Eyebrow Badge */}
            <div className="reveal-up delay-1" style={{ marginBottom: '20px' }}>
              <span className="eyebrow-badge eyebrow-badge-dark" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', borderRadius: '50px', background: 'rgba(255, 255, 255, 0.12)', border: '1px solid rgba(255, 255, 255, 0.25)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                <Sparkles size={14} color="#ffd700" /> India's Most Elegant Pathology Suite
              </span>
            </div>

            {/* Headline */}
            <h2 className="banner-title reveal-up delay-2" style={{ fontSize: '3.8rem', fontWeight: 700, lineHeight: '1.1', marginBottom: '20px', letterSpacing: '-0.03em' }}>
              Ready to <span className="itlic">Transform</span> Your Pathology Lab?
            </h2>

            {/* Subtext */}
            <p className="reveal-up delay-3" style={{ color: '#dde9ff', fontSize: '1.2rem', marginBottom: '44px', fontWeight: 400, lineHeight: '1.6', maxWidth: '680px', margin: '0 auto 44px' }}>
              Join 100+ diagnostic centers boosting daily reporting speed by 70% and providing instant WhatsApp reports today.
            </p>

            {/* CTA Buttons Row */}
            <div className="reveal-up delay-4" style={{ display: 'flex', gap: '16px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', marginBottom: '48px' }}>
              {/* Primary Demo Button */}
              <button
                className="primary"
                style={{ backgroundColor: '#ffffff', color: '#202342', boxShadow: '0 12px 36px rgba(0, 0, 0, 0.25)' }}
                onClick={onOpenInquiry}
              >
                <div className="primary-button-wrapper">
                  <div className="primary-btn-wrap">
                    <span className="primary-button-text" style={{ color: '#202342' }}>Book Free Live Demo</span>
                    <span className="primary-button-text" style={{ color: '#202342' }}>Book Free Live Demo</span>
                  </div>
                  <div className="primary-icon-wrap" style={{ backgroundColor: '#202342' }}>
                    <img
                      src="/images/arrow-up-right-white.svg"
                      alt="Arrow"
                      className="primary-button-icon"
                    />
                  </div>
                </div>
              </button>

              {/* Secondary Download Button */}
              <button
                onClick={triggerWindowsDownload}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  backdropFilter: 'blur(10px)',
                  color: '#ffffff',
                  padding: '16px 28px',
                  borderRadius: '70px',
                  fontWeight: 600,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.22)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Download size={18} /> Download for Windows
              </button>
            </div>

            {/* Trust Proof Chips */}
            <div style={{ display: 'flex', gap: '28px', justifyContent: 'center', flexWrap: 'wrap', fontSize: '0.92rem', color: '#c2d4ff', fontWeight: 600 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={16} color="#768eff" /> 99.9% Offline-Ready
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Zap size={16} color="#ffd700" /> Instant WhatsApp Setup
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={16} color="#10b981" /> 100% Data Security
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
