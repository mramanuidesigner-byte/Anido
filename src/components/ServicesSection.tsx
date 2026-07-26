import React from 'react';



const KEY_FACTS = [
  {
    icon: '/images/sheild-iso-gradient.svg',
    number: '99.9%',
    label: 'Offline-Ready Architecture',
    tag: 'Zero Downtime Guarantee',
    desc: 'Internet band hone par bhi billing, sample entry, aur report drafting kabhi nahi rukti.',
  },
  {
    icon: '/images/thumb-up-iso-gradient.svg',
    number: '70%',
    label: 'Faster Reporting Speed',
    tag: 'Instant Report Generation',
    desc: 'Auto-calculated values aur pre-built test templates se report seconds me deliver hoti hai.',
  },
  {
    icon: '/images/bell-dynamic-gradient.svg',
    number: '100%',
    label: 'Automated WhatsApp Dispatch',
    tag: 'Direct WhatsApp Reports',
    desc: 'Patients & Referring Doctors ko single click pe QR-coded PDF report automatic deliver ho jati hai.',
  },
  {
    icon: '/images/copy-dynamic-gradient.svg',
    number: '100%',
    label: 'Data Security & Privacy',
    tag: 'Encrypted & HIPAA Ready',
    desc: 'Role-based access control, complete patient privacy, aur automated local & cloud backup.',
  },
  {
    icon: '/images/sheild-iso-gradient.svg',
    number: '0%',
    label: 'Maintenance & IT Hassle',
    tag: 'Auto-Backup & Local Sync',
    desc: 'Zero complex IT setup. Low system requirements ke sath ultra-smooth desktop performance.',
  },
  {
    icon: '/images/thumb-up-iso-gradient.svg',
    number: '100%',
    label: 'Barcode & QR Code Tracking',
    tag: 'Smart Sample & Report Verification',
    desc: 'Instant barcode vial sticker generation aur QR-coded digital reports se sample mix-up zero aur report verification instant hota hai.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section className="section service-section" id="services" style={{ backgroundColor: '#f7f8fd', paddingTop: '64px', paddingBottom: '64px' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <span className="eyebrow-badge" style={{ marginBottom: '14px' }}>
            Proven ROI & Performance Metrics
          </span>
          <h2 className="section-title" style={{ fontSize: '3.4rem', color: '#202342', letterSpacing: '-0.03em' }}>
            Key Facts & <span className="itlic" style={{ color: '#4555fd' }}>Metrics That Attract</span> Lab Owners
          </h2>
        </div>

        {/* 3-Column Premium Grid Cards Layout */}
        <div
          className="key-facts-premium-grid"
        >
          {KEY_FACTS.map((item, index) => (
            <div
              key={index}
              className={`single-service-cart reveal-on-scroll delay-${(index % 5) + 1}`}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '28px',
                padding: '32px',
                border: '1px solid rgba(69, 85, 253, 0.14)',
                boxShadow: '0 14px 36px rgba(32, 35, 66, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div>
                {/* Icon & Category Tag Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '16px',
                      backgroundColor: 'rgba(69, 85, 253, 0.08)',
                      border: '1px solid rgba(69, 85, 253, 0.18)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img src={item.icon} alt={item.label} style={{ width: '28px', height: '28px' }} />
                  </div>

                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      color: '#4555fd',
                      background: 'rgba(69, 85, 253, 0.08)',
                      border: '1px solid rgba(69, 85, 253, 0.18)',
                      padding: '5px 12px',
                      borderRadius: '50px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Big Stat Number */}
                <div style={{ fontSize: '3rem', fontWeight: 800, color: '#4555fd', letterSpacing: '-0.04em', lineHeight: '1', marginBottom: '10px' }}>
                  {item.number}
                </div>

                {/* Label Title */}
                <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#202342', marginBottom: '10px', lineHeight: '1.25' }}>
                  {item.label}
                </h3>

                {/* Description */}
                <p style={{ fontSize: '0.94rem', lineHeight: '1.55', color: '#4e516a' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
