import React, { useState } from 'react';

interface PricingSectionProps {
  onOpenInquiry: () => void;
}

const PLANS = [
  {
    name: 'Starter Lab Plan',
    priceMonthly: 1299,
    priceYearly: 999,
    desc: 'Perfect for single pathology labs starting digital billing and automated WhatsApp reports.',
    features: [
      'Unlimited Patient Billing & Receipts',
      'Standard Test Templates (CBC, LFT, KFT, etc.)',
      'Direct WhatsApp & SMS Report Dispatch',
      '99.9% Offline-Ready Desktop Support',
      'Local Auto-Backup & Sync',
    ],
    popular: false,
  },
  {
    name: 'Pro Diagnostic Package',
    priceMonthly: 2499,
    priceYearly: 1999,
    desc: 'Our flagship pathology engine for high-volume labs needing full inventory & doctor tracking.',
    features: [
      'Everything in Starter Plan',
      'Apple-Inspired Glassmorphism UI',
      'Smart Critical Value Auto-Alerts',
      'Doctor Referral & Commission Tracker',
      'Reagent Stock & Expiry Tracking',
      'Barcode & Thermal Receipt Printing',
      '24/7 Priority Support & Cloud Sync',
    ],
    popular: true,
  },
  {
    name: 'Enterprise Chain Pod',
    priceMonthly: 4999,
    priceYearly: 3999,
    desc: 'Comprehensive software suite for multi-branch diagnostic networks & hospital labs.',
    features: [
      'Multi-Branch Centralized Dashboard',
      'Multi-Role Access Control & Audit Logs',
      'Custom Test Template Builder & API',
      'Advanced Revenue & Sample Mix Analytics',
      'Dedicated Account Manager & Setup',
      'Custom Letterhead Branding Options',
    ],
    popular: false,
  },
];

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenInquiry }) => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="section" id="pricing" style={{ backgroundColor: 'var(--primary-color-50)' }}>
      <div className="container">
        <div className="banner-wrap v1" style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h2 className="section-title" style={{ fontSize: '3.2rem' }}>
            Transparent <span className="itlic">Pricing</span> for Every Diagnostic Lab
          </h2>
          <p className="banner-short-text dark" style={{ marginTop: '12px', fontSize: '1.15rem' }}>
            Choose a plan tailored to your lab daily sample volume. No hidden fees. Instant software demo available.
          </p>

          {/* Billing Toggle */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              backgroundColor: '#ffffff',
              padding: '6px',
              borderRadius: '70px',
              marginTop: '28px',
              border: '1px solid rgba(11, 13, 33, 0.08)',
              boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
            }}
          >
            <button
              onClick={() => setIsYearly(false)}
              style={{
                border: 'none',
                padding: '10px 24px',
                borderRadius: '70px',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: !isYearly ? '#202342' : 'transparent',
                color: !isYearly ? '#ffffff' : '#4e516a',
              }}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsYearly(true)}
              style={{
                border: 'none',
                padding: '10px 24px',
                borderRadius: '70px',
                fontWeight: 600,
                fontSize: '0.95rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: isYearly ? '#4555fd' : 'transparent',
                color: isYearly ? '#ffffff' : '#4e516a',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>Yearly Billing</span>
              <span
                style={{
                  backgroundColor: isYearly ? '#ffffff' : '#4555fd',
                  color: isYearly ? '#4555fd' : '#ffffff',
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontWeight: 700,
                }}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            marginTop: '40px',
          }}
        >
          {PLANS.map((plan, idx) => {
            const price = isYearly ? plan.priceYearly : plan.priceMonthly;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: plan.popular ? '#202342' : '#ffffff',
                  color: plan.popular ? '#ffffff' : '#202342',
                  borderRadius: '24px',
                  padding: '40px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  border: plan.popular ? 'none' : '1px solid rgba(11, 13, 33, 0.08)',
                  boxShadow: plan.popular
                    ? '0 20px 40px rgba(32, 35, 66, 0.3)'
                    : '0 8px 24px rgba(0, 0, 0, 0.04)',
                  transition: 'transform 0.3s ease',
                }}
              >
                {plan.popular && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-14px',
                      right: '32px',
                      backgroundColor: '#4555fd',
                      color: '#ffffff',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      padding: '6px 16px',
                      borderRadius: '70px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px' }}>
                    {plan.name}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: plan.popular ? 'rgba(255,255,255,0.7)' : '#4e516a',
                      marginBottom: '28px',
                      lineHeight: '1.5',
                    }}
                  >
                    {plan.desc}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '32px' }}>
                    <span style={{ fontSize: '3.2rem', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.02em' }}>
                      ₹{price}
                    </span>
                    <span style={{ fontSize: '1rem', color: plan.popular ? 'rgba(255,255,255,0.6)' : '#768eff' }}>
                      / month
                    </span>
                  </div>

                  <hr
                    style={{
                      borderColor: plan.popular ? 'rgba(255,255,255,0.15)' : 'rgba(11,13,33,0.08)',
                      marginBottom: '28px',
                    }}
                  />

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.95rem' }}>
                        <div
                          style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            backgroundColor: plan.popular ? '#4555fd' : '#edf2ff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '2px',
                          }}
                        >
                          <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M1 4.5L4.33333 8L11 1"
                              stroke={plan.popular ? '#ffffff' : '#4555fd'}
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <span style={{ color: plan.popular ? 'rgba(255,255,255,0.9)' : '#202342' }}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginTop: '40px' }}>
                  <button
                    className="primary"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      backgroundColor: plan.popular ? '#4555fd' : '#202342',
                    }}
                    onClick={onOpenInquiry}
                  >
                    <div className="primary-button-wrapper" style={{ width: '100%', justifyContent: 'center' }}>
                      <div className="primary-btn-wrap">
                        <span className="primary-button-text">Book Demo for {plan.name}</span>
                        <span className="primary-button-text">Book Demo for {plan.name}</span>
                      </div>
                      <div className="primary-icon-wrap">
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
            );
          })}
        </div>
      </div>
    </section>
  );
};
