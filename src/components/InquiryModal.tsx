import React, { useState } from 'react';
import { X, Send, CheckCircle, Sparkles, User, Phone, Building2, MessageSquare, ShieldCheck, MessageCircle, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';
import { addInquiry } from '../utils/adminStorage';
import './InquiryModal.css';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [activeChip, setActiveChip] = useState<string | null>(null);

  if (!isOpen) return null;

  const sampleVolumeOptions = [
    '⚡ < 50 samples/day',
    '🚀 50-150 samples/day',
    '🏥 150+ samples/day',
    '📲 Need WhatsApp setup'
  ];

  const handleChipClick = (opt: string) => {
    setActiveChip(opt);
    setFormData((prev) => {
      const existing = prev.message ? prev.message.trim() : '';
      if (existing.includes(opt)) return prev;
      return {
        ...prev,
        message: existing ? `${existing} | ${opt}` : opt,
      };
    });
  };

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
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.55 } });
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', company: '', message: '' });
    setActiveChip(null);
    onClose();
  };

  const encodedWhatsAppMessage = encodeURIComponent(
    `Hi ANIDO Team! I'm ${formData.name || 'a Lab Owner'} from ${formData.company || 'my lab'}. I just requested a live demo. Please get in touch!`
  );

  return (
    <div className="inquiry-overlay" onClick={onClose}>
      <div className="inquiry-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="inquiry-header">
          <div>
            <div className="inquiry-badge">
              <Sparkles size={13} />
              <span>Instant 2-Minute Demo Booking</span>
            </div>
            <h3 className="inquiry-title">Book Free Live Demo</h3>
            <p className="inquiry-subtitle">
              See how ANIDO speeds up lab reporting by 70% & automates WhatsApp dispatch.
            </p>
          </div>
          <button className="inquiry-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="inquiry-success-view">
            <div className="inquiry-success-badge">
              <CheckCircle size={40} strokeWidth={2.5} />
            </div>
            <h4 className="inquiry-success-title">Demo Booked Successfully!</h4>
            <p className="inquiry-success-text">
              Thank you, <strong>{formData.name || 'Doctor'}</strong>! Our pathology software specialist will contact you on WhatsApp / Phone within 2 hours.
            </p>

            <div className="inquiry-next-steps-card">
              <div className="inquiry-next-steps-title">What happens next?</div>
              <div className="inquiry-next-step-item">
                <span className="inquiry-step-num">1</span>
                <span>Our team verifies your lab requirements.</span>
              </div>
              <div className="inquiry-next-step-item">
                <span className="inquiry-step-num">2</span>
                <span>We share a personalized live demo link & sample reports.</span>
              </div>
              <div className="inquiry-next-step-item">
                <span className="inquiry-step-num">3</span>
                <span>Get 14 days full access trial with free setup assistance.</span>
              </div>
            </div>

            <div className="inquiry-actions-group">
              <button className="inquiry-btn-secondary" onClick={handleReset}>
                Done & Close
              </button>
              <a
                href={`mailto:support@anido.in?subject=${encodeURIComponent(`New Live Demo Request - ${formData.name || 'Lab Owner'}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nPhone: ${formData.email}\nLab Name: ${formData.company}\nRequirements: ${formData.message}`)}`}
                className="inquiry-btn-secondary"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', background: '#eff6ff', borderColor: '#bfdbfe', color: '#1d4ed8' }}
              >
                <Mail size={16} />
                <span>Email Us</span>
              </a>
              <a
                href={`https://wa.me/919876543210?text=${encodedWhatsAppMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inquiry-btn-whatsapp"
              >
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="inquiry-form">
            <div className="inquiry-field-group">
              <label className="inquiry-label">
                <User size={15} className="inquiry-label-icon" />
                <span>Pathologist / Owner Name</span>
              </label>
              <div className="inquiry-input-wrapper">
                <User size={18} className="inquiry-input-icon" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Ramesh Verma"
                  className="inquiry-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="inquiry-field-group">
              <label className="inquiry-label">
                <Phone size={15} className="inquiry-label-icon" />
                <span>Phone / WhatsApp Number</span>
              </label>
              <div className="inquiry-input-wrapper">
                <Phone size={18} className="inquiry-input-icon" />
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  className="inquiry-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="inquiry-field-group">
              <label className="inquiry-label">
                <Building2 size={15} className="inquiry-label-icon" />
                <span>Lab / Diagnostic Center Name</span>
              </label>
              <div className="inquiry-input-wrapper">
                <Building2 size={18} className="inquiry-input-icon" />
                <input
                  type="text"
                  placeholder="e.g. Apex Diagnostic Center"
                  className="inquiry-input"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
            </div>

            <div className="inquiry-field-group">
              <label className="inquiry-label">
                <MessageSquare size={15} className="inquiry-label-icon" />
                <span>Daily Sample Volume / Software Requirements</span>
              </label>
              <textarea
                rows={3}
                placeholder="e.g. 50-100 samples/day, need WhatsApp delivery & barcode printer setup..."
                className="inquiry-textarea"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
              <div className="inquiry-chips-container">
                {sampleVolumeOptions.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    className={`inquiry-chip ${activeChip === opt ? 'active' : ''}`}
                    onClick={() => handleChipClick(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="inquiry-submit-btn">
              <span>Confirm Live Demo Booking</span>
              <Send size={18} className="inquiry-submit-icon" />
            </button>

            <div className="inquiry-trust-bar">
              <ShieldCheck size={16} className="inquiry-trust-icon" />
              <span>100% Free Demo • Instant WhatsApp Support • No Card Needed</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
