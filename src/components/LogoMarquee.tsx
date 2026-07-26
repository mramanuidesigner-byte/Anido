import React from 'react';

const LOGOS = [
  '/images/frame-3.svg',
  '/images/logo-7.svg',
  '/images/logo-55.svg',
  '/images/frame-1.svg',
  '/images/frame-2.svg',
  '/images/frame-2_1.svg',
];

export const LogoMarquee: React.FC = () => {
  return (
    <section className="section home-slider">
      <div className="container">
        <div>
          <p className="copany-logo-title">
            Trusted by Modern Pathology Labs & Diagnostic Centers across India
          </p>
        </div>
      </div>

      <div className="marquee-wrapper">
        <div className="marquee-wrap">
          {/* Track 1 */}
          <div className="marquee-single-wrap">
            {LOGOS.map((src, i) => (
              <div className="marquee-image-wrap" key={`t1-${i}`}>
                <img src={src} alt="Client Logo" className="marquee-v2-image" />
              </div>
            ))}
          </div>

          {/* Track 2 (Duplicate for infinite seamless loop) */}
          <div className="marquee-single-wrap">
            {LOGOS.map((src, i) => (
              <div className="marquee-image-wrap" key={`t2-${i}`}>
                <img src={src} alt="Client Logo" className="marquee-v2-image" />
              </div>
            ))}
          </div>

          {/* Track 3 */}
          <div className="marquee-single-wrap">
            {LOGOS.map((src, i) => (
              <div className="marquee-image-wrap" key={`t3-${i}`}>
                <img src={src} alt="Client Logo" className="marquee-v2-image" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
