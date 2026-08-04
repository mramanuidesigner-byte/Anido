import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    num: '01',
    q: 'Does ANIDO Pathology Software work without active internet?',
    a: 'Yes! ANIDO is built with a 99.9% Offline-Ready architecture (SQLite/Local Server). Billing, patient registration, and test reporting work completely uninterrupted offline, and data automatically background syncs to the cloud when internet restores.',
  },
  {
    num: '02',
    q: 'How does automated WhatsApp & SMS report dispatch work?',
    a: "Once the pathologist verifies and digitally signs the report, a QR-coded verified PDF report is automatically delivered to the patient's and referring doctor's WhatsApp in a single click.",
  },
  {
    num: '03',
    q: 'How does Doctor Referral & Commission Tracking function?',
    a: 'ANIDO tracks referring doctors for every patient, calculates monthly referral commissions automatically based on custom doctor percentages, and generates one-click financial payout reports.',
  },
  {
    num: '04',
    q: 'Is patient diagnostic data secure and HIPAA-ready?',
    a: 'Yes, ANIDO guarantees 100% Data Security with encrypted storage, multi-role permission controls (Pathologist, Technician, Receptionist, Admin), and zero data loss with automated local sync & backups.',
  },
  {
    num: '05',
    q: 'Can ANIDO integrate with barcode printers & thermal bill machines?',
    a: 'Absolutely! ANIDO connects seamlessly with all standard barcode label printers (TVS, TSC, Zebra) for vial stickers and 2-inch/3-inch thermal printers for instant receipt billing.',
  },
  {
    num: '06',
    q: 'How long does it take to train lab staff and receptionists?',
    a: 'ANIDO is designed with an intuitive, Apple-inspired interface. Your receptionists, technicians, and phlebotomists can learn sample entry, barcode printing, and report dispatch in under 30 minutes without technical training.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section className="section" id="faq" style={{ background: '#f7f8fd', paddingTop: '64px', paddingBottom: '64px' }}>
      <div className="container" style={{ maxWidth: '920px' }}>
        {/* Section Header */}
        <div className="reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="eyebrow-badge reveal-up delay-1" style={{ marginBottom: '14px' }}>
            <HelpCircle size={14} color="#4555fd" /> Everything You Need To Know
          </span>
          <h2 className="section-title reveal-up delay-2" style={{ fontSize: '3.4rem', color: '#202342', letterSpacing: '-0.03em' }}>
            Frequently Asked <span className="itlic" style={{ color: '#4555fd' }}>Questions</span>
          </h2>
          <p className="banner-short-text dark reveal-up delay-3" style={{ textAlign: 'center', marginTop: '10px', fontSize: '1.12rem', maxWidth: '640px', margin: '10px auto 0' }}>
            Have questions about ANIDO Pathology Management Software? Here are answers to common inquiries.
          </p>
        </div>

        {/* Premium Accordion List */}
        <div className="reveal-stagger" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {FAQS.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className={`faq-item reveal-up delay-${(index % 6) + 1}`}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '24px',
                  padding: '24px 32px',
                  border: isOpen ? '1.5px solid rgba(69, 85, 253, 0.4)' : '1px solid rgba(11, 13, 33, 0.08)',
                  boxShadow: isOpen ? '0 16px 40px rgba(69, 85, 253, 0.12)' : '0 6px 20px rgba(32, 35, 66, 0.03)',
                  transform: isOpen ? 'translateY(-2px)' : 'translateY(0)',
                  transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: 'pointer',
                }}
                onClick={() => toggleFaq(index)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: isOpen ? '#4555fd' : '#8e90a6', background: isOpen ? 'rgba(69, 85, 253, 0.08)' : 'rgba(11, 13, 33, 0.04)', padding: '4px 10px', borderRadius: '8px' }}>
                      {faq.num}
                    </span>
                    <h4 style={{ fontSize: '1.22rem', fontWeight: 700, color: '#202342', margin: 0, letterSpacing: '-0.01em' }}>
                      {faq.q}
                    </h4>
                  </div>

                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: isOpen ? '#4555fd' : 'rgba(69, 85, 253, 0.08)',
                      color: isOpen ? '#ffffff' : '#4555fd',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </div>

                {isOpen && (
                  <div style={{ marginTop: '18px', paddingTop: '18px', borderTop: '1px solid rgba(11, 13, 33, 0.06)' }}>
                    <p style={{ color: '#4e516a', fontSize: '1.02rem', lineHeight: '1.65', margin: 0 }}>
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
