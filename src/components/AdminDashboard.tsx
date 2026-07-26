import React, { useState, useEffect } from 'react';
import {
  Users,
  Download,
  Upload,
  Search,
  Trash2,
  Download as DownloadIcon,
  CheckCircle,
  Clock,
  MessageSquare,
  ArrowLeft,
  Plus,
  FileCode,
  ExternalLink,
  Building,
  Lock,
  KeyRound,
  LogOut,
  ShieldAlert,
} from 'lucide-react';
import type { DemoInquiry, WindowsDownloadConfig } from '../utils/adminStorage';
import {
  getInquiries,
  updateInquiryStatus,
  deleteInquiry,
  addInquiry,
  getDownloadConfig,
  loginAdmin,
  verifyAdminToken,
  removeAdminAuthToken,
  uploadSoftwareFile,
  saveDownloadUrl,
  triggerWindowsDownload,
  exportInquiriesCSV,
} from '../utils/adminStorage';

interface AdminDashboardProps {
  onBackToSite: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToSite }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(true);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [activeTab, setActiveTab] = useState<'inquiries' | 'downloader'>('inquiries');
  const [inquiries, setInquiries] = useState<DemoInquiry[]>([]);
  const [downloadConfig, setDownloadConfig] = useState<WindowsDownloadConfig>({
    fileName: 'Anido.Setup.1.0.0.exe',
    fileSize: 'v1.1 Release',
    version: 'v1.1',
    updatedAt: '2026-07-26',
    customUrl: 'https://github.com/mramanuidesigner-byte/Anido/releases/download/v1.1/Anido.Setup.1.0.0.exe',
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'New' | 'Contacted' | 'Completed'>('All');

  // Manual lead modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', phone: '', company: '', message: '' });

  // File Upload states
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const loadData = async () => {
    const list = await getInquiries();
    setInquiries(list);
    const cfg = await getDownloadConfig();
    setDownloadConfig(cfg);
  };

  useEffect(() => {
    const checkTokenSession = async () => {
      setIsVerifying(true);
      const isValid = await verifyAdminToken();
      if (isValid) {
        setIsAuthenticated(true);
        await loadData();
      } else {
        setIsAuthenticated(false);
        removeAdminAuthToken();
      }
      setIsVerifying(false);
    };
    checkTokenSession();
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');
    const result = await loginAdmin(pinInput.trim());
    if (result.success && result.token) {
      setIsAuthenticated(true);
      setPinError('');
      await loadData();
    } else {
      setPinError(result.error || 'Incorrect Admin Passcode');
    }
  };

  const handleLogout = () => {
    removeAdminAuthToken();
    setIsAuthenticated(false);
    setPinInput('');
  };

  if (isVerifying) {
    return (
      <div style={{ backgroundColor: '#090b1e', color: '#ffffff', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        <p style={{ color: '#60a5fa', fontWeight: 600 }}>Verifying Secure Admin Session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div style={{ backgroundColor: '#090b1e', color: '#ffffff', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
        <div style={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(69, 85, 253, 0.3)', borderRadius: '32px', padding: '40px 32px', width: '100%', maxWidth: '440px', boxShadow: '0 30px 70px rgba(0, 0, 0, 0.5)', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '20px', backgroundColor: 'rgba(69, 85, 253, 0.15)', border: '1px solid rgba(69, 85, 253, 0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <Lock size={30} color="#60a5fa" />
          </div>

          <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#60a5fa', background: 'rgba(59, 130, 246, 0.15)', padding: '4px 12px', borderRadius: '50px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            👑 Restricted Access
          </span>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#ffffff', margin: '14px 0 6px' }}>
            ANIDO Admin Portal
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '28px' }}>
            Enter Admin PIN / Passcode to access demo applications & software uploader.
          </p>

          <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <KeyRound size={18} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="password"
                required
                placeholder="Enter Admin Passcode"
                value={pinInput}
                onChange={(e) => { setPinInput(e.target.value); setPinError(''); }}
                style={{
                  width: '100%',
                  padding: '14px 16px 14px 46px',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: pinError ? '1px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.16)',
                  color: '#ffffff',
                  fontSize: '0.95rem',
                  outline: 'none',
                }}
              />
            </div>

            {pinError && (
              <div style={{ color: '#f87171', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <ShieldAlert size={15} /> {pinError}
              </div>
            )}

            <button
              type="submit"
              style={{
                backgroundColor: '#4555fd',
                color: '#ffffff',
                border: 'none',
                padding: '14px 24px',
                borderRadius: '50px',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 10px 24px rgba(69, 85, 253, 0.4)',
                marginTop: '4px',
              }}
            >
              Unlock Admin Dashboard
            </button>
          </form>

          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b' }}>🔒 Protected by JWT Auth</span>
            <button
              onClick={onBackToSite}
              style={{ background: 'none', border: 'none', color: '#60a5fa', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}
            >
              Back to Landing Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleStatusChange = async (id: string, newStatus: 'New' | 'Contacted' | 'Completed') => {
    const updated = await updateInquiryStatus(id, newStatus);
    setInquiries(updated);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      const updated = await deleteInquiry(id);
      setInquiries(updated);
    }
  };

  const handleAddLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLead.name || !newLead.phone) return;
    await addInquiry({
      name: newLead.name,
      phone: newLead.phone,
      company: newLead.company || 'Not Specified',
      message: newLead.message || 'Directly added from admin panel',
      source: 'Direct Call',
    });
    await loadData();
    setNewLead({ name: '', phone: '', company: '', message: '' });
    setIsAddModalOpen(false);
  };

  // Upload file to Backend Express API
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const res = await uploadSoftwareFile(file);
    setIsUploading(false);

    if (res.success && res.config) {
      setDownloadConfig(res.config);
      setUploadSuccessMsg(`File "${file.name}" uploaded to server & linked to Download button!`);
      setTimeout(() => setUploadSuccessMsg(''), 5000);
    } else {
      alert(res.error || 'Failed to upload file to backend server');
    }
  };

  const handleSaveUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput) return;

    const res = await saveDownloadUrl(urlInput);
    if (res.success && res.config) {
      setDownloadConfig(res.config);
      setUrlInput('');
      setUploadSuccessMsg('Download link saved on backend successfully!');
      setTimeout(() => setUploadSuccessMsg(''), 5000);
    } else {
      alert(res.error || 'Failed to save URL');
    }
  };

  const filteredInquiries = inquiries.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalLeads = inquiries.length;
  const newLeadsCount = inquiries.filter((i) => i.status === 'New').length;
  const contactedCount = inquiries.filter((i) => i.status === 'Contacted').length;
  const completedCount = inquiries.filter((i) => i.status === 'Completed').length;

  return (
    <div style={{ backgroundColor: '#090b1e', color: '#ffffff', minHeight: '100vh', fontFamily: 'Plus Jakarta Sans, sans-serif', paddingBottom: '80px' }}>
      {/* Top Header Navigation */}
      <header
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          backgroundColor: 'rgba(15, 20, 48, 0.95)',
          backdropFilter: 'blur(16px)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          padding: '16px 24px',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <img src="/anido_logo.png" alt="ANIDO Logo" style={{ height: '34px', width: 'auto' }} />
            <span
              style={{
                fontSize: '0.76rem',
                fontWeight: 800,
                color: '#60a5fa',
                background: 'rgba(59, 130, 246, 0.15)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                padding: '4px 12px',
                borderRadius: '50px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              👑 Admin Control Center
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={onBackToSite}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                padding: '10px 20px',
                borderRadius: '50px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.16)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)')}
            >
              <ArrowLeft size={16} /> View Landing Page
            </button>

            <button
              onClick={handleLogout}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#f87171',
                padding: '10px 18px',
                borderRadius: '50px',
                fontSize: '0.88rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '36px auto 0', padding: '0 24px' }}>
        {/* Quick Stats Grid Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            marginBottom: '36px',
          }}
        >
          {/* Card 1: Total Leads */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div style={{ width: '52px', height: '52px', borderRadius: '16px', backgroundColor: 'rgba(69, 85, 253, 0.15)', border: '1px solid rgba(69, 85, 253, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={24} color="#60a5fa" />
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Total Demo Applications</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1, marginTop: '4px' }}>{totalLeads}</div>
            </div>
          </div>

          {/* Card 2: New Leads */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div style={{ width: '52px', height: '52px', borderRadius: '16px', backgroundColor: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Clock size={24} color="#fbbf24" />
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Pending New Leads</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fbbf24', lineHeight: 1.1, marginTop: '4px' }}>{newLeadsCount}</div>
            </div>
          </div>

          {/* Card 3: Contacted Labs */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div style={{ width: '52px', height: '52px', borderRadius: '16px', backgroundColor: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle size={24} color="#34d399" />
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Contacted & Demos</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#34d399', lineHeight: 1.1, marginTop: '4px' }}>{contactedCount + completedCount}</div>
            </div>
          </div>

          {/* Card 4: Windows Software File */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              padding: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
            }}
          >
            <div style={{ width: '52px', height: '52px', borderRadius: '16px', backgroundColor: 'rgba(168, 85, 247, 0.15)', border: '1px solid rgba(168, 85, 247, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileCode size={24} color="#c084fc" />
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Linked Windows File</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '170px', marginTop: '4px' }}>
                {downloadConfig.fileName}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Pill Buttons */}
        <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '16px', marginBottom: '28px' }}>
          <button
            onClick={() => setActiveTab('inquiries')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              borderRadius: '70px',
              fontSize: '0.95rem',
              fontWeight: 700,
              cursor: 'pointer',
              border: activeTab === 'inquiries' ? '1px solid #4555fd' : '1px solid transparent',
              backgroundColor: activeTab === 'inquiries' ? '#4555fd' : 'rgba(255, 255, 255, 0.06)',
              color: '#ffffff',
              transition: 'all 0.25s ease',
            }}
          >
            <Users size={18} /> Demo Applications ({totalLeads})
          </button>

          <button
            onClick={() => setActiveTab('downloader')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              borderRadius: '70px',
              fontSize: '0.95rem',
              fontWeight: 700,
              cursor: 'pointer',
              border: activeTab === 'downloader' ? '1px solid #4555fd' : '1px solid transparent',
              backgroundColor: activeTab === 'downloader' ? '#4555fd' : 'rgba(255, 255, 255, 0.06)',
              color: '#ffffff',
              transition: 'all 0.25s ease',
            }}
          >
            <Upload size={18} /> Windows Installer File Uploader
          </button>
        </div>

        {/* TAB 1: DEMO APPLICATIONS & LEADS TABLE */}
        {activeTab === 'inquiries' && (
          <div>
            {/* Search & Actions Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', flex: 1 }}>
                {/* Search Bar */}
                <div style={{ position: 'relative', minWidth: '280px', flex: 1 }}>
                  <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    placeholder="Search by Pathologist name, Phone, or Lab..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 16px 12px 44px',
                      borderRadius: '50px',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none',
                    }}
                  />
                </div>

                {/* Status Filter Buttons */}
                <div style={{ display: 'flex', gap: '6px', background: 'rgba(255, 255, 255, 0.06)', padding: '4px', borderRadius: '50px' }}>
                  {(['All', 'New', 'Contacted', 'Completed'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '50px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        border: 'none',
                        backgroundColor: statusFilter === st ? '#4555fd' : 'transparent',
                        color: statusFilter === st ? '#ffffff' : '#94a3b8',
                      }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons: Export CSV & Manual Add */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={exportInquiriesCSV}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    color: '#ffffff',
                    padding: '10px 18px',
                    borderRadius: '50px',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <DownloadIcon size={16} /> Export CSV
                </button>

                <button
                  onClick={() => setIsAddModalOpen(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#4555fd',
                    border: 'none',
                    color: '#ffffff',
                    padding: '10px 20px',
                    borderRadius: '50px',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <Plus size={16} /> Add Manual Lead
                </button>
              </div>
            </div>

            {/* Inquiries Table */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '24px', overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                  <thead>
                    <tr style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#94a3b8', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      <th style={{ padding: '16px 20px' }}>Date & ID</th>
                      <th style={{ padding: '16px 20px' }}>Pathologist / Owner Name</th>
                      <th style={{ padding: '16px 20px' }}>Phone / WhatsApp</th>
                      <th style={{ padding: '16px 20px' }}>Lab / Diagnostic Center</th>
                      <th style={{ padding: '16px 20px' }}>Requirements / Message</th>
                      <th style={{ padding: '16px 20px' }}>Status</th>
                      <th style={{ padding: '16px 20px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInquiries.length === 0 ? (
                      <tr>
                        <td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: '#94a3b8' }}>
                          No demo applications found.
                        </td>
                      </tr>
                    ) : (
                      filteredInquiries.map((item) => (
                        <tr key={item.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
                          <td style={{ padding: '16px 20px', whiteSpace: 'nowrap' }}>
                            <div style={{ fontWeight: 700, color: '#ffffff' }}>{item.id}</div>
                            <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>{item.createdAt}</div>
                          </td>

                          <td style={{ padding: '16px 20px', fontWeight: 700, color: '#ffffff' }}>
                            {item.name}
                            {item.source === 'Newsletter' && (
                              <span style={{ marginLeft: '8px', fontSize: '0.7rem', color: '#60a5fa', background: 'rgba(59, 130, 246, 0.15)', padding: '2px 8px', borderRadius: '4px' }}>Newsletter</span>
                            )}
                          </td>

                          <td style={{ padding: '16px 20px', whiteSpace: 'nowrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span>{item.phone}</span>
                              <a
                                href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(item.name)},%20thank%20you%20for%20applying%20for%20ANIDO%20Pathology%20Software%20Live%20Demo!`}
                                target="_blank"
                                rel="noreferrer"
                                style={{ color: '#25D366', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', background: 'rgba(37, 211, 102, 0.1)', padding: '3px 8px', borderRadius: '6px' }}
                                title="Chat on WhatsApp"
                              >
                                <MessageSquare size={13} /> WhatsApp
                              </a>
                            </div>
                          </td>

                          <td style={{ padding: '16px 20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#e2e8f0' }}>
                              <Building size={14} color="#60a5fa" /> {item.company}
                            </div>
                          </td>

                          <td style={{ padding: '16px 20px', maxWidth: '280px', color: '#94a3b8', fontSize: '0.85rem' }}>
                            {item.message}
                          </td>

                          <td style={{ padding: '16px 20px' }}>
                            <select
                              value={item.status}
                              onChange={(e) => handleStatusChange(item.id, e.target.value as any)}
                              style={{
                                backgroundColor: item.status === 'New' ? 'rgba(245, 158, 11, 0.2)' : item.status === 'Contacted' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                                color: item.status === 'New' ? '#fbbf24' : item.status === 'Contacted' ? '#60a5fa' : '#34d399',
                                border: '1px solid rgba(255, 255, 255, 0.15)',
                                padding: '6px 12px',
                                borderRadius: '50px',
                                fontSize: '0.82rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                outline: 'none',
                              }}
                            >
                              <option value="New" style={{ background: '#0f172a', color: '#fbbf24' }}>🟡 New Application</option>
                              <option value="Contacted" style={{ background: '#0f172a', color: '#60a5fa' }}>🔵 Contacted</option>
                              <option value="Completed" style={{ background: '#0f172a', color: '#34d399' }}>🟢 Completed / Demo Given</option>
                            </select>
                          </td>

                          <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                            <button
                              onClick={() => handleDelete(item.id)}
                              style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px' }}
                              title="Delete Lead"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WINDOWS INSTALLER FILE UPLOADER */}
        {activeTab === 'downloader' && (
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {uploadSuccessMsg && (
              <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#34d399', padding: '16px 20px', borderRadius: '16px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600 }}>
                <CheckCircle size={20} color="#34d399" /> {uploadSuccessMsg}
              </div>
            )}

            {/* Currently Active Download File Card */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(69, 85, 253, 0.3)', borderRadius: '28px', padding: '32px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#60a5fa', background: 'rgba(59, 130, 246, 0.15)', padding: '4px 12px', borderRadius: '50px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Active Connected Windows File
                  </span>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', marginTop: '10px' }}>
                    {downloadConfig.fileName}
                  </h3>
                </div>

                <button
                  onClick={triggerWindowsDownload}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    backgroundColor: '#3b82f6',
                    color: '#ffffff',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '50px',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    boxShadow: '0 8px 20px rgba(59, 130, 246, 0.4)',
                  }}
                >
                  <Download size={18} /> Test Download Now
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '0.88rem', color: '#94a3b8' }}>
                <div>
                  <strong>File Size:</strong> <span style={{ color: '#ffffff' }}>{downloadConfig.fileSize}</span>
                </div>
                <div>
                  <strong>Version Tag:</strong> <span style={{ color: '#ffffff' }}>{downloadConfig.version}</span>
                </div>
                <div>
                  <strong>Last Updated:</strong> <span style={{ color: '#ffffff' }}>{downloadConfig.updatedAt}</span>
                </div>
              </div>
            </div>

            {/* Local File Drag & Drop Upload Form */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '2px dashed rgba(255, 255, 255, 0.2)', borderRadius: '28px', padding: '40px', textAlign: 'center', marginBottom: '32px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'rgba(69, 85, 253, 0.15)', border: '1px solid rgba(69, 85, 253, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Upload size={30} color="#60a5fa" />
              </div>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                Upload Your Software Setup File (.exe / .msi / .zip)
              </h4>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '24px', maxWidth: '480px', margin: '0 auto 24px' }}>
                Select your software setup file from your computer. Once uploaded, any visitor who clicks "Download for Windows" on your landing page will download this file directly!
              </p>

              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: isUploading ? '#374151' : '#4555fd',
                  color: '#ffffff',
                  padding: '14px 32px',
                  borderRadius: '50px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: isUploading ? 'not-allowed' : 'pointer',
                  boxShadow: '0 10px 24px rgba(69, 85, 253, 0.4)',
                }}
              >
                <FileCode size={18} /> {isUploading ? 'Uploading to Server...' : 'Select & Upload File'}
                <input type="file" onChange={handleFileUpload} disabled={isUploading} style={{ display: 'none' }} accept=".exe,.msi,.zip,.rar,.tar" />
              </label>
            </div>

            {/* Direct External Download URL Option */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '24px', padding: '28px' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ExternalLink size={18} color="#60a5fa" /> Or Set Direct Cloud / Google Drive Link
              </h4>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '16px' }}>
                If your installer file is hosted on Google Drive, Dropbox, AWS S3, or your server, paste the direct URL here:
              </p>

              <form onSubmit={handleSaveUrl} style={{ display: 'flex', gap: '12px' }}>
                <input
                  type="url"
                  placeholder="https://yourserver.com/downloads/ANIDO_Setup.exe"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '12px 18px',
                    borderRadius: '50px',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    color: '#ffffff',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    padding: '12px 24px',
                    borderRadius: '50px',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  Save URL
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Add Manual Lead Modal */}
      {isAddModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(9, 11, 30, 0.85)', backdropFilter: 'blur(12px)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
          <div style={{ backgroundColor: '#0f172a', border: '1px solid rgba(255, 255, 255, 0.15)', borderRadius: '24px', padding: '36px', width: '100%', maxWidth: '480px' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', marginBottom: '20px' }}>Add New Demo Application</h3>
            <form onSubmit={handleAddLeadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.84rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Pathologist / Owner Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Anil Gupta"
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', backgroundColor: 'rgba(255, 255, 255, 0.06)', border: '1px solid rgba(255, 255, 255, 0.14)', color: '#ffffff' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.84rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Phone / WhatsApp Number *</label>
                <input
                  type="text"
                  required
                  placeholder="+91 98765 00000"
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', backgroundColor: 'rgba(255, 255, 255, 0.06)', border: '1px solid rgba(255, 255, 255, 0.14)', color: '#ffffff' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.84rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Lab / Diagnostic Center Name</label>
                <input
                  type="text"
                  placeholder="e.g. City Diagnostic Lab"
                  value={newLead.company}
                  onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', backgroundColor: 'rgba(255, 255, 255, 0.06)', border: '1px solid rgba(255, 255, 255, 0.14)', color: '#ffffff' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.84rem', fontWeight: 600, color: '#94a3b8', display: 'block', marginBottom: '6px' }}>Requirements / Notes</label>
                <textarea
                  rows={3}
                  placeholder="Notes about phone call or demo requirement..."
                  value={newLead.message}
                  onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', backgroundColor: 'rgba(255, 255, 255, 0.06)', border: '1px solid rgba(255, 255, 255, 0.14)', color: '#ffffff', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  style={{ padding: '10px 20px', borderRadius: '50px', backgroundColor: 'transparent', border: '1px solid rgba(255, 255, 255, 0.2)', color: '#ffffff', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 24px', borderRadius: '50px', backgroundColor: '#4555fd', border: 'none', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
                >
                  Save Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
