import React, { useState } from 'react';
import { Star, CheckCircle2, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    quote: "ANIDO transformed our lab's reporting speed by 70%. Instant WhatsApp PDF delivery eliminated patient waiting lines completely, and offline billing saved us during internet downtime!",
    highlight: "⚡ 70% Faster Turnaround Time",
    author: "Dr. Ramesh Verma",
    role: "Chief Pathologist, Apex Diagnostics",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=240&q=80",
    rating: 5,
    city: "Delhi NCR",
  },
  {
    id: 2,
    quote: "Doctor Commission Tracker and Reagent Expiry alerts saved our multi-branch network over ₹40,000 every single month in unaccounted commission calculations and chemical kit wastage.",
    highlight: "💰 ₹40,000 Monthly Net Savings",
    author: "Dr. Sunita Sharma",
    role: "Managing Director, CarePath Network",
    avatar: "https://images.unsplash.com/photo-1594824813566-78a05c33842c?auto=format&fit=crop&w=240&q=80",
    rating: 5,
    city: "Mumbai",
  },
  {
    id: 3,
    quote: "The Apple-inspired glass UI is remarkable. Our phlebotomy staff and lab technicians learned the entire barcode printing and report dispatch process in under 30 minutes without any training!",
    highlight: "⏱️ 30-Min Instant Staff Onboarding",
    author: "Dr. Amit Patel",
    role: "Founder, CityCare Pathology Chain",
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=240&q=80",
    rating: 5,
    city: "Ahmedabad",
  },
  {
    id: 4,
    quote: "Abnormality flags and auto-calculated parameters across CBC & Biochemistry templates is a game-changer. We have eliminated manual reference-range errors completely!",
    highlight: "🔬 100% Diagnostic Error-Free",
    author: "Dr. Rajesh Mukherjee",
    role: "Head of Pathology, BioHealth Diagnostics",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
    rating: 5,
    city: "Kolkata",
  },
  {
    id: 5,
    quote: "Instant barcode vial generation combined with thermal bill receipts helped our reception counter handle 3x more patients during morning peak rush hours with zero mix-ups.",
    highlight: "🚀 3x Patient Registration Capacity",
    author: "Dr. Ananya Reddy",
    role: "Director, Pulse Diagnostics Network",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80",
    rating: 5,
    city: "Hyderabad",
  },
  {
    id: 6,
    quote: "Moving to 100% WhatsApp digital report delivery reduced paper printing expenses to zero, and our patients love getting QR-coded reports on their phones within 15 minutes!",
    highlight: "📱 100% Digital & Zero Paper Cost",
    author: "Dr. Vikramaditya Joshi",
    role: "Founder, MetroLab Diagnostics",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
    rating: 5,
    city: "Bangalore",
  },
];

const DOUBLE_TESTIMONIALS = [...TESTIMONIALS, ...TESTIMONIALS];

export const Testimonials: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section
      className="section"
      id="testimonials"
      style={{
        backgroundColor: '#f7f8fd',
        paddingTop: '100px',
        paddingBottom: '100px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container reveal-up">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="eyebrow-badge reveal-up delay-1" style={{ marginBottom: '14px' }}>
            Verified Client Success
          </span>
          <h2 className="section-title reveal-up delay-2" style={{ fontSize: '3.4rem', color: '#202342', letterSpacing: '-0.03em' }}>
            Trusted Feedback from <span className="itlic" style={{ color: '#4555fd' }}>Pathologists & Lab Owners</span>
          </h2>
          <p className="banner-short-text dark reveal-up delay-3" style={{ textAlign: 'center', marginTop: '10px', fontSize: '1.12rem', maxWidth: '640px', margin: '10px auto 0' }}>
            See how diagnostic labs across India scale daily patient capacity with ANIDO's pathology software.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Auto-Scroll Ticker Showcase */}
      <div
        className="testimonials-ticker-container reveal-scale delay-2"
        style={{
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
          paddingTop: '10px',
          paddingBottom: '20px',
        }}
      >
        <div
          className="testimonials-ticker-track"
          style={{
            display: 'flex',
            gap: '32px',
            width: 'max-content',
          }}
        >
          {DOUBLE_TESTIMONIALS.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="testimonial-ticker-card"
              onMouseEnter={() => setActiveCard(item.id)}
              onMouseLeave={() => setActiveCard(null)}
              style={{
                width: 'min(420px, 84vw)',
                flexShrink: 0,
                backgroundColor: '#ffffff',
                borderRadius: '32px',
                padding: '36px',
                border: activeCard === item.id ? '1.5px solid rgba(69, 85, 253, 0.4)' : '1px solid rgba(11, 13, 33, 0.08)',
                boxShadow: activeCard === item.id ? '0 24px 50px rgba(69, 85, 253, 0.12)' : '0 10px 30px rgba(32, 35, 66, 0.04)',
                transform: activeCard === item.id ? 'translateY(-8px)' : 'translateY(0)',
                transition: 'border 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Background Translucent Quote Icon Watermark */}
              <Quote
                size={80}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  color: 'rgba(69, 85, 253, 0.05)',
                  pointerEvents: 'none',
                }}
              />

              <div>
                {/* Header Meta: Rating Stars + Verified Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={17} fill="#ffb700" color="#ffb700" />
                    ))}
                  </div>

                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', fontWeight: 700, color: '#10b981', background: 'rgba(16, 185, 129, 0.08)', padding: '4px 12px', borderRadius: '50px' }}>
                    <CheckCircle2 size={13} color="#10b981" /> Verified Lab
                  </span>
                </div>

                {/* Key Impact Metric Pill */}
                <div style={{ marginBottom: '18px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#4555fd', background: 'rgba(69, 85, 253, 0.08)', padding: '6px 14px', borderRadius: '50px', display: 'inline-block' }}>
                    {item.highlight}
                  </span>
                </div>

                {/* Main Quote Content */}
                <p style={{ fontSize: '1.02rem', fontWeight: 500, color: '#202342', lineHeight: '1.6', marginBottom: '28px', fontStyle: 'italic' }}>
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info Footer */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', paddingTop: '20px', borderTop: '1px solid rgba(11, 13, 33, 0.06)' }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src={item.avatar}
                    alt={item.author}
                    style={{ width: '52px', height: '52px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #4555fd' }}
                  />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#202342' }}>{item.author}</div>
                  <div style={{ fontSize: '0.85rem', color: '#768eff', fontWeight: 600 }}>{item.role}</div>
                  <div style={{ fontSize: '0.78rem', color: '#a2a3b1', fontWeight: 500 }}>📍 {item.city}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
