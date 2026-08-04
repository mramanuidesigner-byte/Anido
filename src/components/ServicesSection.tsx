import React from 'react';
import { WifiOff, Zap, MessageCircle, ShieldCheck, RefreshCw, QrCode } from 'lucide-react';

const KEY_FACTS = [
  {
    icon: WifiOff,
    number: '99.9%',
    label: 'Offline-Ready Architecture',
    tag: 'Zero Downtime Guarantee',
    desc: 'Internet band hone par bhi billing, sample entry, aur report drafting kabhi nahi rukti.',
    accentColor: '#3b82f6',
    iconBg: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    badgeBg: 'rgba(59, 130, 246, 0.08)',
    badgeBorder: 'rgba(59, 130, 246, 0.2)',
  },
  {
    icon: Zap,
    number: '70%',
    label: 'Faster Reporting Speed',
    tag: 'Instant Report Generation',
    desc: 'Auto-calculated values aur pre-built test templates se report seconds me deliver hoti hai.',
    accentColor: '#f59e0b',
    iconBg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    badgeBg: 'rgba(245, 158, 11, 0.08)',
    badgeBorder: 'rgba(245, 158, 11, 0.2)',
  },
  {
    icon: MessageCircle,
    number: '100%',
    label: 'Automated WhatsApp Dispatch',
    tag: 'Direct WhatsApp Reports',
    desc: 'Patients & Referring Doctors ko single click pe QR-coded PDF report automatic deliver ho jati hai.',
    accentColor: '#10b981',
    iconBg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    badgeBg: 'rgba(16, 185, 129, 0.08)',
    badgeBorder: 'rgba(16, 185, 129, 0.2)',
  },
  {
    icon: ShieldCheck,
    number: '100%',
    label: 'Data Security & Privacy',
    tag: 'Encrypted & HIPAA Ready',
    desc: 'Role-based access control, complete patient privacy, aur automated local & cloud backup.',
    accentColor: '#6366f1',
    iconBg: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
    badgeBg: 'rgba(99, 102, 241, 0.08)',
    badgeBorder: 'rgba(99, 102, 241, 0.2)',
  },
  {
    icon: RefreshCw,
    number: '0%',
    label: 'Maintenance & IT Hassle',
    tag: 'Auto-Backup & Local Sync',
    desc: 'Zero complex IT setup. Low system requirements ke sath ultra-smooth desktop performance.',
    accentColor: '#8b5cf6',
    iconBg: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
    badgeBg: 'rgba(139, 92, 246, 0.08)',
    badgeBorder: 'rgba(139, 92, 246, 0.2)',
  },
  {
    icon: QrCode,
    number: '100%',
    label: 'Barcode & QR Code Tracking',
    tag: 'Smart Sample & Report Verification',
    desc: 'Instant barcode vial sticker generation aur QR-coded digital reports se sample mix-up zero aur report verification instant hota hai.',
    accentColor: '#06b6d4',
    iconBg: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    badgeBg: 'rgba(6, 182, 212, 0.08)',
    badgeBorder: 'rgba(6, 182, 212, 0.2)',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section className="section service-section" id="services" style={{ backgroundColor: '#f8fafc', paddingTop: '40px', paddingBottom: '40px' }}>
      <div className="container">
        {/* Section Header */}
        <div className="reveal-up" style={{ textAlign: 'center', marginBottom: '28px' }}>
          <span className="eyebrow-badge reveal-up delay-1" style={{ marginBottom: '10px' }}>
            Proven ROI & Performance Metrics
          </span>
          <h2 className="section-title reveal-up delay-2" style={{ fontSize: '3rem', color: '#202342', letterSpacing: '-0.03em' }}>
            Key Facts & <span className="itlic" style={{ color: '#4555fd' }}>Metrics That Attract</span> Lab Owners
          </h2>
        </div>

        {/* 3-Column Premium Grid Cards Layout */}
        <div className="key-facts-premium-grid responsive-3col-grid reveal-stagger">
          {KEY_FACTS.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className={`single-service-cart reveal-up delay-${(index % 6) + 1}`}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '24px',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  boxShadow: '0 8px 24px rgba(30, 41, 59, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div>
                  {/* Icon & Category Tag Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', gap: '10px' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '14px',
                        background: item.iconBg,
                        boxShadow: `0 6px 16px ${item.accentColor}30`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        flexShrink: 0,
                      }}
                    >
                      <IconComponent size={22} strokeWidth={2.2} />
                    </div>

                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        color: item.accentColor,
                        background: item.badgeBg,
                        border: `1px solid ${item.badgeBorder}`,
                        padding: '4px 10px',
                        borderRadius: '50px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* Big Stat Number */}
                  <div style={{ fontSize: '2.6rem', fontWeight: 800, color: item.accentColor, letterSpacing: '-0.04em', lineHeight: '1', marginBottom: '8px' }}>
                    {item.number}
                  </div>

                  {/* Label Title */}
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '6px', lineHeight: '1.25' }}>
                    {item.label}
                  </h3>

                  {/* Description */}
                  <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: '#475569', margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
