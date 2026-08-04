import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoMarquee } from './components/LogoMarquee';
import { IntroSection } from './components/IntroSection';
import { ServicesSection } from './components/ServicesSection';
import { GrowthSteps } from './components/GrowthSteps';
import { ProjectShowcase } from './components/ProjectShowcase';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { AdminDashboard } from './components/AdminDashboard';

export function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isAdminView, setIsAdminView] = useState(window.location.hash === '#admin');

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminView(window.location.hash === '#admin');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (isAdminView) return;

    // Comprehensive list of UI selectors to automatically animate on scroll
    const selectorsToAnimate = [
      '.section-title',
      '.banner-title',
      '.banner-short-text',
      '.eyebrow-badge',
      '.single-service-cart',
      '.intro-card',
      '.choose-left-wrap',
      '.choose-right-wrap',
      '.works-bg-wrapper',
      '.works-test-analytics-card',
      '.testimonials-ticker-container',
      '.how-works-wrapper > div',
      '.key-facts-premium-grid > div',
      '.responsive-3col-grid > div',
      '.responsive-2col-grid > div',
      '.responsive-4col-grid > div',
      '.faq-item',
      '.cta-banner-card',
      '.feature-showcase-item',
      '.hero-float-badge',
      '.site-footer .footer-brand-col',
      '.site-footer .footer-links-col',
      '.site-footer .footer-bottom-flex'
    ];

    selectorsToAnimate.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, index) => {
        if (
          !el.classList.contains('reveal-on-scroll') &&
          !el.classList.contains('reveal-scale') &&
          !el.classList.contains('reveal-left') &&
          !el.classList.contains('reveal-right') &&
          !el.classList.contains('reveal-up')
        ) {
          el.classList.add('reveal-on-scroll');
          // Add staggered delays for sequential reveal
          const delayClass = `delay-${(index % 8) + 1}`;
          el.classList.add(delayClass);
        }
      });
    });

    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.06,
      rootMargin: '0px 0px -30px 0px',
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const revealElements = document.querySelectorAll(
      '.reveal-on-scroll, .reveal-scale, .reveal-left, .reveal-right, .reveal-up, .reveal-stagger'
    );
    
    // Automatically trigger reveal for elements already visible near the top of the viewport
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('revealed');
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [isAdminView]);

  if (isAdminView) {
    return <AdminDashboard onBackToSite={() => { window.location.hash = ''; setIsAdminView(false); }} />;
  }

  return (
    <div className="page-wrapper">
      {/* Navigation Header */}
      <Navbar onOpenInquiry={() => setIsInquiryOpen(true)} />

      {/* Hero Banner */}
      <Hero onOpenInquiry={() => setIsInquiryOpen(true)} />

      {/* Client Logos Marquee */}
      <LogoMarquee />

      {/* Intro & Benefits */}
      <IntroSection onOpenInquiry={() => setIsInquiryOpen(true)} />

      {/* Key Metrics */}
      <ServicesSection />

      {/* 4 Steps Workflow */}
      <GrowthSteps />

      {/* Core Features Showcase */}
      <ProjectShowcase />

      {/* Testimonials */}
      <Testimonials />

      {/* FAQs */}
      <FaqSection />

      {/* Bottom CTA Banner */}
      <CtaBanner onOpenInquiry={() => setIsInquiryOpen(true)} />

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
    </div>
  );
}

export default App;
