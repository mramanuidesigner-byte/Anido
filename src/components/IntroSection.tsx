import React from 'react';

interface IntroSectionProps {
  onOpenInquiry: () => void;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section className="section no-padding-top" id="about">
      <div className="container">
        <div className="choose-wrapper">
          {/* Choose Sellmark Agency Left Card */}
          <div className="choose-left-wrap">
            <div className="growth-image-wrap">
              <img
                src="/images/choose-image.png"
                alt="Digital Growth Showcase"
                className="image"
              />
              <img
                src="/images/growth.svg"
                alt="Growth Metrics Badge"
                className="growth-image"
              />
            </div>

            <div className="chosse-wrap">
              <h3 className="choose-title">
                Why Choose ANIDO <span className="itlic black">for Your Pathology Lab</span>
              </h3>
              <p style={{ color: 'var(--primary-black-400)', fontSize: '1.08rem', lineHeight: '1.6', marginBottom: '28px' }}>
                ANIDO is designed specifically for Diagnostic Lab Owners, Pathologists, and Patients to eliminate delays, prevent errors, and scale your daily lab revenue.
              </p>

              <div className="footer-btn-wrap v1">
                <button
                  className="primary"
                  style={{ backgroundColor: '#4555fd' }}
                  onClick={onOpenInquiry}
                >
                  <div className="primary-button-wrapper">
                    <div className="primary-btn-wrap">
                      <span className="primary-button-text">Book Free Live Demo</span>
                      <span className="primary-button-text">Book Free Live Demo</span>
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
          </div>

          {/* Target Customer Benefits Right Card */}
          <div className="choose-right-wrap">
            <div>
              <p className="we-are-text">Target Customer Benefits</p>
              <h3>
                Tailored Solutions for <span className="itlic">Diagnostic Lab</span> <span className="squad">Owners</span>
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.95rem', color: '#e0e2ec', lineHeight: '1.5' }}>
                {/* Lab Owners Card */}
                <div style={{ background: '#ffffff', padding: '24px', borderRadius: '20px', border: '1px solid rgba(69, 85, 253, 0.18)', boxShadow: '0 10px 30px rgba(32, 35, 66, 0.06)' }}>
                  <strong style={{ color: '#202342', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '1.4rem' }}>🏥</span> For Diagnostic Lab Owners
                  </strong>
                  <ul style={{ margin: 0, paddingLeft: '22px', color: '#4e516a', fontSize: '1rem', lineHeight: '1.7', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <li><strong style={{ color: '#202342' }}>Business Growth:</strong> Fast patient registration aur quick turnaround time se daily patient count badhein.</li>
                    <li><strong style={{ color: '#202342' }}>Cost Saving:</strong> Zero recurring paper cost aur reagent wastage control.</li>
                  </ul>
                </div>


              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
