export interface DemoInquiry {
  id: string;
  name: string;
  phone: string;
  company: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Completed';
  source: 'Live Demo Form' | 'Newsletter' | 'Direct Call';
}

export interface WindowsDownloadConfig {
  fileName: string;
  fileSize: string;
  version: string;
  updatedAt: string;
  customUrl?: string;
}

const ADMIN_TOKEN_KEY = 'anido_admin_auth_token';
const API_BASE_URL = '/api';

// Auth Token Helpers
export const getAdminAuthToken = (): string | null => {
  return sessionStorage.getItem(ADMIN_TOKEN_KEY);
};

export const setAdminAuthToken = (token: string): void => {
  sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
};

export const removeAdminAuthToken = (): void => {
  sessionStorage.removeItem(ADMIN_TOKEN_KEY);
};

// 1. Submit Demo Application (Public Frontend)
export const addInquiry = async (inquiry: {
  name: string;
  phone: string;
  company?: string;
  message?: string;
  source?: string;
}): Promise<boolean> => {
  try {
    const res = await fetch(`${API_BASE_URL}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry),
    });
    const data = await res.json();
    return res.ok && data.success;
  } catch (err) {
    console.error('Error submitting inquiry to backend:', err);
    return false;
  }
};

// 2. Admin Login Verification (Backend API - JWT Token)
export const loginAdmin = async (passcode: string): Promise<{ success: boolean; token?: string; error?: string }> => {
  try {
    const res = await fetch(`${API_BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ passcode }),
    });
    const data = await res.json();
    if (res.ok && data.success && data.token) {
      setAdminAuthToken(data.token);
      return { success: true, token: data.token };
    }
    return { success: false, error: data.error || 'Login failed' };
  } catch (err) {
    console.error('Backend login error:', err);
    return { success: false, error: 'Could not connect to backend server' };
  }
};

// 3. Verify Stored JWT Admin Token with Backend
export const verifyAdminToken = async (): Promise<boolean> => {
  try {
    const token = getAdminAuthToken();
    if (!token) return false;

    const res = await fetch(`${API_BASE_URL}/admin/verify`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.ok;
  } catch (err) {
    return false;
  }
};

// 4. Fetch Inquiries (Admin Only Backend Call)
export const getInquiries = async (): Promise<DemoInquiry[]> => {
  try {
    const token = getAdminAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/inquiries`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Error fetching inquiries from backend:', err);
    return [];
  }
};

// 5. Update Inquiry Status (Admin Only Backend Call)
export const updateInquiryStatus = async (
  id: string,
  status: 'New' | 'Contacted' | 'Completed'
): Promise<DemoInquiry[]> => {
  try {
    const token = getAdminAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/inquiries/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    return data.inquiries || [];
  } catch (err) {
    console.error('Error updating inquiry status on backend:', err);
    return [];
  }
};

// 6. Delete Inquiry (Admin Only Backend Call)
export const deleteInquiry = async (id: string): Promise<DemoInquiry[]> => {
  try {
    const token = getAdminAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/inquiries/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    return data.inquiries || [];
  } catch (err) {
    console.error('Error deleting inquiry on backend:', err);
    return [];
  }
};

export const WINDOWS_RELEASE_URL = 'https://github.com/mramanuidesigner-byte/Anido/releases/download/v1.1/Anido.Setup.1.0.0.exe';

// 7. Get Download Config (Backend Config)
export const getDownloadConfig = async (): Promise<WindowsDownloadConfig> => {
  try {
    const res = await fetch(`${API_BASE_URL}/download/config`);
    if (!res.ok) throw new Error('Config request failed');
    return await res.json();
  } catch (err) {
    console.error('Error reading backend download config:', err);
    return {
      fileName: 'Anido.Setup.1.0.0.exe',
      fileSize: 'v1.1 Release',
      version: 'v1.1',
      updatedAt: '2026-07-26',
      customUrl: WINDOWS_RELEASE_URL,
    };
  }
};

// 8. Upload Windows Software File to Backend Disk (Admin Only)
export const uploadSoftwareFile = async (file: File): Promise<{ success: boolean; config?: WindowsDownloadConfig; error?: string }> => {
  try {
    const token = getAdminAuthToken();
    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch(`${API_BASE_URL}/admin/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const data = await res.json();
    if (res.ok && data.success) {
      return { success: true, config: data.config };
    }
    return { success: false, error: data.error || 'Upload failed' };
  } catch (err) {
    console.error('Error uploading file to backend:', err);
    return { success: false, error: 'Could not upload file to backend server' };
  }
};

// 9. Save Custom Cloud Download URL (Admin Only)
export const saveDownloadUrl = async (url: string): Promise<{ success: boolean; config?: WindowsDownloadConfig; error?: string }> => {
  try {
    const token = getAdminAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/config/url`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      return { success: true, config: data.config };
    }
    return { success: false, error: data.error || 'URL save failed' };
  } catch (err) {
    console.error('Error saving download URL on backend:', err);
    return { success: false, error: 'Could not save download URL' };
  }
};

// 10. Trigger Windows Download from Release URL or Backend Endpoint
export const triggerWindowsDownload = (): void => {
  window.open(WINDOWS_RELEASE_URL, '_blank', 'noopener,noreferrer');
};

// 11. Export Inquiries as CSV
export const exportInquiriesCSV = async (): Promise<void> => {
  const inquiries = await getInquiries();
  if (!inquiries.length) return;

  const headers = ['ID', 'Name', 'Phone / WhatsApp', 'Lab / Company', 'Requirements / Message', 'Date', 'Status', 'Source'];
  const rows = inquiries.map((i) => [
    `"${i.id}"`,
    `"${i.name.replace(/"/g, '""')}"`,
    `"${i.phone.replace(/"/g, '""')}"`,
    `"${i.company.replace(/"/g, '""')}"`,
    `"${i.message.replace(/"/g, '""')}"`,
    `"${i.createdAt}"`,
    `"${i.status}"`,
    `"${i.source}"`,
  ]);

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `ANIDO_Demo_Inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
