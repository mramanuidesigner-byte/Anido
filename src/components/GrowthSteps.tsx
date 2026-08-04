import React, { useState } from 'react';
import { Rocket } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: '/images/frame_149__1.svg',
    title: 'Book a live demo or register your lab',
    desc: "Book your free live demo to see how ANIDO optimizes your lab's daily workflow, test reporting, and doctor commissions.",
  },
  {
    num: '02',
    icon: '/images/frame_149__2.svg',
    title: 'Configure pre-built templates & barcode hardware',
    desc: 'Set up Hematology, Biochemistry, Serology templates, barcode printers, and thermal bill receipts in minutes.',
  },
  {
    num: '03',
    icon: '/images/frame_149__3.svg',
    title: 'Run uninterrupted billing & instant WhatsApp dispatch',
    desc: 'Generate instant billing receipts, enter test values offline/online, and dispatch QR-coded PDF reports directly to patients.',
  },
  {
    num: '04',
    icon: '/images/frame_149__1.svg',
    title: 'Track daily revenue, reagent stock & doctor payouts',
    desc: 'Monitor real-time lab analytics, low reagent stock alerts, and automated doctor commission reports from a single dashboard.',
  },
];

export const GrowthSteps: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="section" id="how-it-works" style={{ backgroundColor: '#ffffff', paddingTop: '40px', paddingBottom: '48px' }}>
      <div className="container">
        <div className="how-works-wrapper">
          {/* Left Graphic Flash Card */}
          <div className="works-bg-wrapper reveal-left">
            {/* Animated Floating Test Analytics UI Card */}
            <div className="works-test-analytics-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                <div>
                  <h4 style={{ fontSize: '1.02rem', fontWeight: 700, color: '#202342', margin: 0 }}>Test Analytics</h4>
                  <p style={{ fontSize: '0.76rem', color: '#7c7e96', margin: '2px 0 0' }}>Test categories and total volume.</p>
                </div>
                <div style={{ fontSize: '0.74rem', fontWeight: 600, color: '#4e516a', background: '#f0f1f7', padding: '4px 10px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Month <span style={{ fontSize: '0.65rem' }}>▼</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: '14px', alignItems: 'center' }}>
                {/* SVG Donut Chart */}
                <div style={{ position: 'relative', width: '90px', height: '90px' }}>
                  <svg width="90" height="90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="38" fill="transparent" stroke="#3b82f6" strokeWidth="12" strokeDasharray="69 170" strokeDashoffset="0" strokeLinecap="round" />
                    <circle cx="50" cy="50" r="38" fill="transparent" stroke="#10b981" strokeWidth="12" strokeDasharray="33 170" strokeDashoffset="-74" strokeLinecap="round" />
                    <circle cx="50" cy="50" r="38" fill="transparent" stroke="#8b5cf6" strokeWidth="12" strokeDasharray="33 170" strokeDashoffset="-112" strokeLinecap="round" />
                    <circle cx="50" cy="50" r="38" fill="transparent" stroke="#f97316" strokeWidth="12" strokeDasharray="33 170" strokeDashoffset="-150" strokeLinecap="round" />
                  </svg>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                    <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#a2a3b1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>TOTAL</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#202342', lineHeight: 1 }}>5</span>
                  </div>
                </div>

                {/* Legend List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3b82f6', display: 'inline-block' }}></span>
                      <span style={{ fontWeight: 600, color: '#202342' }}>Total</span>
                      <span style={{ fontSize: '0.68rem', color: '#8e90a6' }}>2 tests</span>
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#3b82f6', background: 'rgba(59, 130, 246, 0.1)', padding: '2px 7px', borderRadius: '6px' }}>29%</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block' }}></span>
                      <span style={{ fontWeight: 600, color: '#202342' }}>Hemoglobin</span>
                      <span style={{ fontSize: '0.68rem', color: '#8e90a6' }}>1 tests</span>
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 7px', borderRadius: '6px' }}>14%</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#8b5cf6', display: 'inline-block' }}></span>
                      <span style={{ fontWeight: 600, color: '#202342' }}>Platelet</span>
                      <span style={{ fontSize: '0.68rem', color: '#8e90a6' }}>1 tests</span>
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#8b5cf6', background: 'rgba(139, 92, 246, 0.1)', padding: '2px 7px', borderRadius: '6px' }}>14%</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f97316', display: 'inline-block' }}></span>
                      <span style={{ fontWeight: 600, color: '#202342' }}>Hematocrit</span>
                      <span style={{ fontSize: '0.68rem', color: '#8e90a6' }}>1 tests</span>
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#f97316', background: 'rgba(249, 115, 22, 0.1)', padding: '2px 7px', borderRadius: '6px' }}>14%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="top-image-wrap">
              <img
                src="/images/frame_149.svg"
                alt="Rating Star Icon"
              />
              <h5 className="top-text">
                4.9 <span className="itlic">Rated Pathology Software</span>
              </h5>
            </div>
          </div>

          {/* Right Steps Accordion */}
          <div className="reveal-right">
            <div style={{ marginBottom: '28px' }}>
              <span className="eyebrow-badge reveal-up delay-1" style={{ marginBottom: '12px' }}>
                <Rocket size={14} color="#4555fd" /> Effortless Onboarding Workflow
              </span>
              <h2 className="section-title reveal-up delay-2" style={{ fontSize: '3.2rem', color: '#202342', letterSpacing: '-0.03em', lineHeight: '1.1' }}>
                Automate Your Lab in <span className="itlic" style={{ color: '#4555fd' }}>Quick 4 Simple</span> Steps
              </h2>
            </div>

            {/* Premium Step Cards Accordion */}
            <div className="reveal-stagger" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {STEPS.map((step, index) => {
                const isActive = activeTab === index;
                return (
                  <div
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={`reveal-up delay-${index + 1}`}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '20px',
                      padding: '20px 24px',
                      border: isActive ? '1.5px solid rgba(69, 85, 253, 0.4)' : '1px solid rgba(11, 13, 33, 0.08)',
                      boxShadow: isActive ? '0 16px 36px rgba(69, 85, 253, 0.12)' : '0 4px 14px rgba(32, 35, 66, 0.03)',
                      transform: isActive ? 'translateY(-2px)' : 'translateY(0)',
                      transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <img src={step.icon} alt="Step icon" width="24" height="24" />
                      <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#202342', margin: 0 }}>
                        {step.title}
                      </h4>
                    </div>

                    {isActive && (
                      <p style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid rgba(11, 13, 33, 0.06)', color: '#4e516a', fontSize: '0.96rem', lineHeight: '1.6', margin: '14px 0 0' }}>
                        {step.desc}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
