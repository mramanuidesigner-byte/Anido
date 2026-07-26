import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="div-block-3">
      <div className="navber-container navber">
        <div className="navbar-wrapper-v1">
          <div className="left-navber-wrap">
            {/* Site Logo */}
            <a href="#home" className="site-logo-link" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
              <img src="/anido_logo.png" alt="ANIDO Logo" style={{ height: '28px', width: 'auto', display: 'block' }} />
            </a>

            {/* Nav Menu Links */}
            <nav className={`desktop-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
              {/* Pages Dropdown Trigger */}
              <div
                className="dropdown-v1-wrapper"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
                style={{ position: 'relative' }}
              >
                <button
                  className="nav-item-link"
                  style={{
                    background: 'none',
                    border: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    color: isDropdownOpen ? '#4555fd' : 'rgba(255,255,255,0.9)',
                  }}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <span>Overview</span>
                  <ChevronDown
                    size={14}
                    style={{
                      transition: 'transform 0.3s ease',
                      transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  />
                </button>

                {/* Dropdown Megamenu */}
                {isDropdownOpen && (
                  <div className="dropdown-mega-menu">
                    <div className="dropdown-column">
                      <p className="dropdown-col-title">Software Highlights</p>
                      <a href="#home" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>Home</a>
                      <a href="#about" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>Target Benefits</a>
                      <a href="#services" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>Key Metrics</a>
                      <a href="#works" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>Core Features</a>
                      <a href="#faq" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>FAQs</a>
                    </div>

                    <div className="dropdown-column">
                      <p className="dropdown-col-title">Key Modules</p>
                      <a href="#works" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>Apple-Inspired Glass UI</a>
                      <a href="#works" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>Smart Test Reporting</a>
                      <a href="#works" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>WhatsApp Dispatch</a>
                      <a href="#works" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>Doctor Commissions</a>
                    </div>

                    <div className="dropdown-column">
                      <p className="dropdown-col-title">Technical USPs</p>
                      <a href="#services" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>99.9% Offline-Ready</a>
                      <a href="#services" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>70% Faster TAT</a>
                      <a href="#services" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>100% Data Security</a>
                      <a href="#services" className="dropdown-link" onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}>Barcode & Thermal Print</a>
                    </div>
                  </div>
                )}
              </div>

              <a href="#about" className="nav-item-link" onClick={() => setIsMobileMenuOpen(false)}>Benefits</a>
              <a href="#services" className="nav-item-link" onClick={() => setIsMobileMenuOpen(false)}>Key Facts</a>
              <a href="#works" className="nav-item-link" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
              <a href="#faq" className="nav-item-link" onClick={() => setIsMobileMenuOpen(false)}>FAQs</a>
            </nav>
          </div>

          <div className="nav-btn-wrap">
            {/* Webflow Dual-Text Slide Button */}
            <button className="primary primary-nav" onClick={() => { onOpenInquiry(); setIsMobileMenuOpen(false); }}>
              <div className="primary-button-wrapper">
                <div className="primary-btn-wrap">
                  <span className="primary-button-text">Free Demo</span>
                  <span className="primary-button-text">Free Demo</span>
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

            {/* Mobile Hamburger toggle */}
            <button
              className="mobile-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={20} color="#ffffff" /> : <Menu size={20} color="#ffffff" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
