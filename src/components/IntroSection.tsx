import React, { useState } from 'react';
import { Building2, Microscope, UserCheck, CheckCircle2, Zap, ArrowRight, TrendingUp, ShieldCheck, Smartphone, Award } from 'lucide-react';

interface IntroSectionProps {
  onOpenInquiry: () => void;
}

const PERSONAS = [
  {
    id: 'lab-owners',
    label: 'Lab Owners',
    icon: Building2,
    tag: 'ROI & Business Growth',
    color: '#4555fd',
    gradient: 'linear-gradient(135deg, #4555fd, #2563eb)',
    badgeBg: 'rgba(69, 85, 253, 0.08)',
    badgeBorder: 'rgba(69, 85, 253, 0.2)',
    points: [
      { title: '3x Daily Patient Throughput', desc: 'Fast registration, barcode vial stickers, and auto-billing eliminate counter queues.' },
      { title: 'Zero Reagent & Paper Wastage', desc: 'Digital WhatsApp delivery & inventory tracking save up to ₹45,000/month.' },
      { title: 'B2B & Doctor Referral Billing', desc: 'Manage collection centers, doctor commissions, and franchisee accounts effortlessly.' },
    ],
    metric: '+340%',
    metricLabel: 'Daily Lab Capacity Scale',
  },
  {
    id: 'pathologists',
    label: 'Pathologists',
    icon: Microscope,
    tag: 'Speed & Accuracy',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    badgeBg: 'rgba(139, 92, 246, 0.08)',
    badgeBorder: 'rgba(139, 92, 246, 0.2)',
    points: [
      { title: 'Pre-Calculated Test Formulas', desc: 'Auto-calculates Lipid Ratios, eGFR, Absolute Counts & flags panic values instantly.' },
      { title: 'One-Click Digital Signatures', desc: 'Approve batches of reports with encrypted digital signatures and NABL compliance.' },
      { title: 'Customizable PDF Templates', desc: 'Apple-inspired clean PDF layouts with lab header, QR code, and NABL logos.' },
    ],
    metric: '99.8%',
    metricLabel: 'Diagnostic Accuracy & QC',
  },
  {
    id: 'patients',
    label: 'Patients & Doctors',
    icon: UserCheck,
    tag: 'Instant Trust & Ease',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    badgeBg: 'rgba(16, 185, 129, 0.08)',
    badgeBorder: 'rgba(16, 185, 129, 0.2)',
    points: [
      { title: 'Direct WhatsApp PDF Reports', desc: 'Patients receive high-res PDF test reports on WhatsApp as soon as approved.' },
      { title: 'QR Code Verification', desc: 'Referring doctors scan the QR code to verify report authenticity online in seconds.' },
      { title: 'Parameter Trend Graphs', desc: 'Reports include historical parameter comparison graphs for chronic patient care.' },
    ],
    metric: '< 30s',
    metricLabel: 'WhatsApp Delivery Speed',
  },
];

export const IntroSection: React.FC<IntroSectionProps> = ({ onOpenInquiry }) => {
  const [activePersona, setActivePersona] = useState('lab-owners');

  const currentPersona = PERSONAS.find((p) => p.id === activePersona) || PERSONAS[0];
  const PersonaIcon = currentPersona.icon;

  return (
    <section className="section" id="about" style={{ backgroundColor: '#ffffff', paddingTop: '50px', paddingBottom: '40px', position: 'relative' }}>
      <div className="container">
        
        {/* Main 2-Column Responsive Grid Layout */}
        <div
          className="intro-grid-responsive responsive-2col-grid"
          style={{
            alignItems: 'stretch',
            gap: '28px',
          }}
        >
          {/* LEFT COLUMN: WHY CHOOSE ANIDO HERO CARD */}
          <div
            className="intro-card left-card reveal-left"
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: '32px',
              padding: 'clamp(24px, 4vw, 40px) clamp(20px, 3.5vw, 36px)',
              border: '1px solid rgba(226, 232, 240, 0.9)',
              boxShadow: '0 12px 36px rgba(30, 41, 59, 0.04)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Ambient Backlight Orb */}
            <div
              style={{
                position: 'absolute',
                top: '-40px',
                right: '-40px',
                width: '260px',
                height: '260px',
                background: 'radial-gradient(circle, rgba(69, 85, 253, 0.12) 0%, transparent 70%)',
                pointerEvents: 'none',
                borderRadius: '50%',
              }}
            />

            <div>
              {/* Top Live Dashboard Mockup Card */}
              <div
                className="floating-card-animated"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '20px 22px',
                  border: '1px solid rgba(69, 85, 253, 0.16)',
                  boxShadow: '0 16px 40px rgba(32, 35, 66, 0.08)',
                  marginBottom: '28px',
                  position: 'relative',
                  cursor: 'pointer',
                }}
              >
                {/* Header Pills */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', fontWeight: 800, color: '#334155', textTransform: 'uppercase' }}>
                    <span className="live-pulse-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', boxShadow: '0 0 8px #10b981' }} />
                    ANIDO Live Lab OS
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#4555fd', background: 'rgba(69, 85, 253, 0.08)', padding: '4px 10px', borderRadius: '50px' }}>
                    v4.2 Connected
                  </span>
                </div>

                {/* Big Metric Display */}
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Revenue & Efficiency Growth
                    </div>
                    <div style={{ fontSize: 'clamp(2.2rem, 5vw, 2.8rem)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.04em', lineHeight: '1.1' }}>
                      99<span style={{ color: '#4555fd', fontSize: '1.8rem' }}>%</span>
                    </div>
                  </div>

                  <div
                    className="pulse-glow-icon"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, #4555fd 0%, #2563eb 100%)',
                      boxShadow: '0 8px 20px rgba(69, 85, 253, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      flexShrink: 0,
                    }}
                  >
                    <TrendingUp size={22} />
                  </div>
                </div>

                {/* Feature Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', background: '#f1f5f9', padding: '5px 12px', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Smartphone size={13} color="#10b981" /> Auto WhatsApp
                  </span>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', background: '#f1f5f9', padding: '5px 12px', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldCheck size={13} color="#4555fd" /> 256-Bit Encrypted
                  </span>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#475569', background: '#f1f5f9', padding: '5px 12px', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Zap size={13} color="#f59e0b" /> Offline Ready
                  </span>
                </div>
              </div>

              {/* Title & Copy */}
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.8vw, 2.4rem)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: '1.2', marginBottom: '14px' }}>
                Why Choose ANIDO <span className="itlic" style={{ color: '#4555fd' }}>for Your Pathology Lab</span>
              </h2>

              <p style={{ color: '#475569', fontSize: '1rem', lineHeight: '1.65', marginBottom: '28px' }}>
                ANIDO is engineered specifically for Indian Diagnostic Lab Owners, Pathologists, and Patients to eliminate delays, prevent reagent wastage, and scale daily lab revenue.
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <button
                className="primary"
                style={{
                  backgroundColor: '#4555fd',
                  width: '100%',
                  justifyContent: 'center',
                  padding: '16px 28px',
                  borderRadius: '16px',
                  boxShadow: '0 12px 28px rgba(69, 85, 253, 0.3)',
                }}
                onClick={onOpenInquiry}
              >
                <div className="primary-button-wrapper" style={{ width: '100%', justifyContent: 'center' }}>
                  <div className="primary-btn-wrap">
                    <span className="primary-button-text" style={{ fontSize: '1.02rem', fontWeight: 700 }}>Book Free Live Demo</span>
                    <span className="primary-button-text" style={{ fontSize: '1.02rem', fontWeight: 700 }}>Book Free Live Demo</span>
                  </div>
                  <div className="primary-icon-wrap" style={{ backgroundColor: '#ffffff', borderRadius: '50%' }}>
                    <ArrowRight size={18} color="#4555fd" />
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE PERSONA BENEFITS SWITCHER */}
          <div
            className="intro-card right-card reveal-right"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '32px',
              padding: 'clamp(24px, 4vw, 40px) clamp(20px, 3.5vw, 36px)',
              border: '1px solid rgba(226, 232, 240, 0.9)',
              boxShadow: '0 12px 36px rgba(30, 41, 59, 0.04)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              {/* Header Label */}
              <div style={{ marginBottom: '18px' }}>
                <span className="eyebrow-badge" style={{ marginBottom: '10px' }}>
                  Target Customer Benefits
                </span>
                <h3 style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.2rem)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: '1.2' }}>
                  Tailored Solutions for <span className="itlic" style={{ color: currentPersona.color, transition: 'color 0.3s ease' }}>{currentPersona.label}</span>
                </h3>
              </div>

              {/* Interactive 3-Tab Persona Pill Switcher */}
              <div
                style={{
                  display: 'flex',
                  gap: '6px',
                  backgroundColor: '#f1f5f9',
                  padding: '6px',
                  borderRadius: '18px',
                  marginBottom: '24px',
                  flexWrap: 'wrap',
                }}
              >
                {PERSONAS.map((persona) => {
                  const IconComp = persona.icon;
                  const isActive = persona.id === activePersona;
                  return (
                    <button
                      key={persona.id}
                      onClick={() => setActivePersona(persona.id)}
                      style={{
                        flex: '1 1 120px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        padding: '10px 12px',
                        borderRadius: '12px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        backgroundColor: isActive ? '#ffffff' : 'transparent',
                        color: isActive ? persona.color : '#64748b',
                        boxShadow: isActive ? '0 4px 14px rgba(15, 23, 42, 0.08)' : 'none',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <IconComp size={16} color={isActive ? persona.color : '#64748b'} />
                      {persona.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Benefit Persona Content Box */}
              <div
                style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: '24px',
                  padding: '24px',
                  border: `1px solid ${currentPersona.badgeBorder}`,
                  transition: 'all 0.35s ease',
                }}
              >
                {/* Top Badge & Metric Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '12px',
                        background: currentPersona.gradient,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        flexShrink: 0,
                      }}
                    >
                      <PersonaIcon size={19} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: currentPersona.color,
                        background: currentPersona.badgeBg,
                        border: `1px solid ${currentPersona.badgeBorder}`,
                        padding: '4px 10px',
                        borderRadius: '50px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {currentPersona.tag}
                    </span>
                  </div>

                  {/* Highlight Metric Badge */}
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.35rem', fontWeight: 800, color: currentPersona.color, lineHeight: '1' }}>
                      {currentPersona.metric}
                    </div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>
                      {currentPersona.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Bullet Feature List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {currentPersona.points.map((pt, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <div
                        style={{
                          marginTop: '3px',
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: currentPersona.badgeBg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <CheckCircle2 size={15} color={currentPersona.color} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: '0.96rem', fontWeight: 700, color: '#0f172a', margin: '0 0 2px' }}>
                          {pt.title}
                        </h4>
                        <p style={{ fontSize: '0.86rem', lineHeight: '1.5', color: '#475569', margin: 0 }}>
                          {pt.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Trust Note */}
            <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', fontWeight: 600, color: '#64748b' }}>
              <Award size={16} color={currentPersona.color} /> Tested across 500+ NABL & ISO Pathology Labs in India
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
