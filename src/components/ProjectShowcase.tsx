import React, { useRef, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const FEATURES = [
  {
    id: 1,
    num: '01',
    tag: 'UI & UX Excellence',
    title: 'Apple-Inspired Glassmorphism UI',
    desc: 'High-tech pathology interface designed for speed, clarity and modern lab aesthetics.',
    image: '/features/feature_ui_glassmorphism_1785003516302.png',
  },
  {
    id: 2,
    num: '02',
    tag: 'Automated Diagnostics',
    title: 'Automated Test Reports & Abnormality Flags',
    desc: 'Instant calculations & automated abnormal parameter highlights across all test categories.',
    image: '/features/feature_smart_reports_1785003534031.png',
  },
  {
    id: 3,
    num: '03',
    tag: 'Instant WhatsApp Dispatch',
    title: 'Automated WhatsApp PDF Report Dispatch',
    desc: 'Go 100% paperless and deliver QR-coded verified PDF reports directly to patient WhatsApp.',
    image: '/features/feature_whatsapp_dispatch_1785003550378.png',
  },
  {
    id: 4,
    num: '04',
    tag: 'Financial Growth',
    title: 'Doctor Referral & Commission Tracker',
    desc: 'Hassle-free doctor payouts, monthly commission percentages & detailed ledger reports.',
    image: '/features/feature_doctor_commission_1785003565043.png',
  },
  {
    id: 5,
    num: '05',
    tag: 'Inventory Intelligence',
    title: 'Reagent Stock & Expiry Warning Alerts',
    desc: 'Real-time reagent volume consumption tracking & minimum stock reorder alerts.',
    image: '/features/feature_reagent_stock_1785003579447.png',
  },
  {
    id: 6,
    num: '06',
    tag: 'Smart Hardware Integration',
    title: 'Barcode Sample Tracking & Thermal Printing',
    desc: 'Instant barcode sticker print for test vials, thermal bills & customizable report print.',
    image: '/features/feature_barcode_tracking_1785003594692.png',
  },
];

export const ProjectShowcase: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Intercept vertical mouse wheel to scroll horizontally through feature cards
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      const currentScroll = container.scrollLeft;

      const isScrollingDown = e.deltaY > 0;
      const isScrollingUp = e.deltaY < 0;

      if (
        (isScrollingDown && currentScroll < maxScrollLeft - 4) ||
        (isScrollingUp && currentScroll > 4)
      ) {
        e.preventDefault();
        container.scrollLeft += e.deltaY * 1.35;
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <section
      id="works"
      style={{
        backgroundColor: '#ffffff',
        paddingTop: '64px',
        paddingBottom: '64px',
        color: '#202342',
        position: 'relative',
        overflow: 'hidden',
      }}
      className="section"
    >
      {/* Centered Header */}
      <div className="container reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span className="eyebrow-badge reveal-up delay-1" style={{ marginBottom: '14px' }}>
          <Sparkles size={14} color="#4555fd" /> Cutting-Edge Pathology Automation
        </span>
        <h2 className="section-title reveal-up delay-2" style={{ fontSize: '3.8rem', fontWeight: 700, color: '#202342', letterSpacing: '-0.04em', lineHeight: '1.1', marginBottom: '14px' }}>
          We have <span className="itlic" style={{ color: '#4555fd' }}>built</span>
        </h2>
        <p className="reveal-up delay-3" style={{ color: '#4e516a', fontSize: '1.12rem', maxWidth: '640px', margin: '0 auto', lineHeight: '1.55' }}>
          We go beyond traditional lab software. We deliver value with cutting-edge, data-driven pathology strategies.
        </p>
      </div>

      {/* Horizontal Scroll Cards Track */}
      <div
        ref={scrollContainerRef}
        className="features-scroll-wrapper-hidden"
        style={{
          overflowX: 'auto',
          overflowY: 'hidden',
          scrollBehavior: 'smooth',
          paddingLeft: 'max(24px, calc((100vw - 1280px) / 2))',
          paddingRight: 'max(24px, calc((100vw - 1280px) / 2))',
          paddingBottom: '16px',
        }}
      >
        <div className="reveal-stagger" style={{ display: 'flex', gap: '32px', width: 'max-content' }}>
          {FEATURES.map((feature, idx) => (
            <div
              key={feature.id}
              className={`project-showcase-card feature-showcase-item reveal-scale delay-${(idx % 6) + 1}`}
              style={{
                width: 'min(440px, 84vw)',
                flexShrink: 0,
                backgroundColor: '#ffffff',
                borderRadius: '32px',
                padding: '24px',
                border: '1px solid rgba(69, 85, 253, 0.14)',
                boxShadow: '0 20px 48px rgba(32, 35, 66, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = 'rgba(69, 85, 253, 0.35)';
                e.currentTarget.style.boxShadow = '0 28px 60px rgba(69, 85, 253, 0.14)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(69, 85, 253, 0.14)';
                e.currentTarget.style.boxShadow = '0 20px 48px rgba(32, 35, 66, 0.06)';
              }}
            >
              {/* Image Container on TOP */}
              <div
                style={{
                  width: '100%',
                  height: '320px',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  marginBottom: '20px',
                  backgroundColor: '#f7f8fd',
                  position: 'relative',
                  border: '1px solid rgba(11, 13, 33, 0.06)',
                }}
              >
                {/* Floating Category Pill */}
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    zIndex: 2,
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(69, 85, 253, 0.2)',
                    padding: '6px 14px',
                    borderRadius: '50px',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    color: '#4555fd',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  {feature.tag}
                </div>

                <img
                  src={feature.image}
                  alt={feature.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                  className="project-image-hover"
                />
              </div>

              {/* Title & Subtext BELOW Image */}
              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#768eff', marginBottom: '6px', letterSpacing: '0.05em' }}>
                  FEATURE {feature.num}
                </div>
                <h3 style={{ fontSize: '1.45rem', fontWeight: 700, color: '#202342', lineHeight: '1.25', marginBottom: '10px', letterSpacing: '-0.02em' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#4e516a', fontSize: '0.94rem', lineHeight: '1.55', marginBottom: '16px' }}>
                  {feature.desc}
                </p>

                {/* Bottom Action Link */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: 700, color: '#4555fd' }}>
                  <span>Explore Capabilities</span>
                  <ArrowRight size={16} color="#4555fd" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
