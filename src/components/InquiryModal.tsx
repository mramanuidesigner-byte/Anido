import React, { useState } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { addInquiry } from '../utils/adminStorage';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      addInquiry({
        name: formData.name,
        phone: formData.email,
        company: formData.company || 'Not Specified',
        message: formData.message || 'Booked Live Demo from Modal',
        source: 'Live Demo Form',
      });
    }
    setSubmitted(true);
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', company: '', message: '' });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 700 }}>Book Free Live Demo</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>See how ANIDO speeds up lab reporting by 70% & automates WhatsApp dispatch.</p>
          </div>
          <button className="cart-icon-btn" style={{ background: '#f0f2f8', color: '#0b0d21' }} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '32px 0' }}>
            <CheckCircle size={56} color="#4cd964" style={{ marginBottom: '16px' }} />
            <h4 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '8px' }}>Demo Booked Successfully!</h4>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>
              Thank you, {formData.name}! Our pathology software specialist will contact you on WhatsApp / Phone within 2 hours.
            </p>
            <button className="btn-pill-blue" onClick={handleReset}>
              <span>Close Window</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: '6px' }}>Pathologist / Owner Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Ramesh Verma"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)', fontFamily: 'inherit' }}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: '6px' }}>Phone / WhatsApp Number</label>
              <input
                type="text"
                required
                placeholder="+91 98765 43210"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)', fontFamily: 'inherit' }}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: '6px' }}>Lab / Diagnostic Center Name</label>
              <input
                type="text"
                placeholder="e.g. Apex Diagnostic Center"
                style={{ width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)', fontFamily: 'inherit' }}
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', marginBottom: '6px' }}>Daily Sample Volume / Software Requirements</label>
              <textarea
                rows={3}
                required
                placeholder="e.g. 50-100 samples/day, need WhatsApp delivery & barcode printer setup..."
                style={{ width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)', fontFamily: 'inherit', resize: 'vertical' }}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button type="submit" className="btn-pill-blue" style={{ marginTop: '8px', justifyContent: 'center' }}>
              <span>Confirm Live Demo Booking</span>
              <Send size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
