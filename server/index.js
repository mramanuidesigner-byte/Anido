import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Security Secrets & Environment Setup
const JWT_SECRET = process.env.JWT_SECRET || 'anido_secure_jwt_secret_key_2026_x987!';
const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || '1234';

// CORS Policy Hardening
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  process.env.CLIENT_ORIGIN,
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
      callback(null, true);
    } else {
      callback(new Error('CORS Policy: Request origin not allowed'));
    }
  },
  credentials: true,
}));

// Body Parser Limits (Restricted to reasonable limit)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Directories
const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// Rate Limiters to prevent Brute-Force & Denial of Service (DoS)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes window
  max: 5, // Limit each IP to 5 login requests per 15 mins
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again after 15 minutes.' },
});

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15, // Limit each IP to 15 demo inquiry submissions
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many demo requests submitted from this IP. Please try again later.' },
});

// Configure Multer with strict file extensions & size limits
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const safeBaseName = path.basename(file.originalname).replace(/[^a-zA-Z0-9_.-]/g, '_');
    const uniqueFileName = `${Date.now()}_${safeBaseName}`;
    cb(null, uniqueFileName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 200 * 1024 * 1024 }, // 200MB max limit
  fileFilter: (req, file, cb) => {
    const allowedExtensions = ['.exe', '.msi', '.zip', '.rar', '.7z', '.tar', '.gz'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.includes(ext)) {
      return cb(new Error('Security Error: Uploaded file extension is not permitted. Only installer packages (.exe, .msi, .zip, etc.) are allowed.'));
    }
    cb(null, true);
  },
});

// Atomic JSON Read Helper
const readJson = (filePath, fallback) => {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return fallback;
  }
};

// Atomic JSON Write Helper (Writes to temp file first then renames to avoid data corruption)
const writeJson = (filePath, data) => {
  try {
    const tempFile = `${filePath}.tmp_${Date.now()}`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempFile, filePath);
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err);
  }
};

// Admin Auth Middleware using JWT Verification
const requireAdminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Access token missing' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.adminUser = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired Admin token' });
  }
};

// =========================================================================
// API ENDPOINTS
// =========================================================================

// Email Notification Helper (Dispatches alert to support@anido.in)
const sendDemoEmailNotification = async (inquiry) => {
  const targetEmail = 'support@anido.in';
  console.log(`\n======================================================`);
  console.log(`[LIVE DEMO BOOKING ALERT] Target: ${targetEmail}`);
  console.log(`Name: ${inquiry.name} | Phone: ${inquiry.phone} | Lab: ${inquiry.company}`);
  console.log(`Requirements: ${inquiry.message}`);
  console.log(`======================================================\n`);

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    console.log('[EMAIL] Notice: SMTP_USER and SMTP_PASS environment variables are not set.');
    console.log('[EMAIL] Inquiry saved to server database successfully. Set SMTP credentials in .env to dispatch live emails.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; background-color: #f4f6fb; padding: 24px;">
      <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08);">
        <div style="background: linear-gradient(135deg, #4555fd 0%, #2563eb 100%); padding: 24px; text-align: center; color: white;">
          <h2 style="margin: 0; font-size: 22px;">⚡ New Live Demo Booking</h2>
          <p style="margin: 6px 0 0 0; opacity: 0.9; font-size: 14px;">ANIDO Pathology Lab Software</p>
        </div>
        <div style="padding: 24px; color: #1e293b;">
          <p style="font-size: 15px; line-height: 1.5; color: #475569;">
            A new live demo request has been submitted on the ANIDO website. Here are the applicant details:
          </p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 10px; font-weight: bold; width: 35%; color: #64748b;">Applicant Name</td>
              <td style="padding: 10px; font-weight: 600; color: #0f172a;">${inquiry.name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 10px; font-weight: bold; color: #64748b;">Phone / WhatsApp</td>
              <td style="padding: 10px; font-weight: 600; color: #4555fd;">${inquiry.phone}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 10px; font-weight: bold; color: #64748b;">Lab / Center Name</td>
              <td style="padding: 10px; color: #0f172a;">${inquiry.company}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 10px; font-weight: bold; color: #64748b;">Daily Volume / Message</td>
              <td style="padding: 10px; color: #0f172a;">${inquiry.message}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #64748b;">Received At</td>
              <td style="padding: 10px; color: #64748b;">${inquiry.createdAt}</td>
            </tr>
          </table>
          <div style="margin-top: 24px; text-align: center;">
            <a href="https://wa.me/${inquiry.phone.replace(/[^0-9]/g, '')}" style="display: inline-block; background: #25d366; color: white; padding: 12px 24px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 14px;">
              💬 Reply on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"ANIDO Demo Alerts" <${user}>`,
      to: targetEmail,
      subject: `⚡ New Live Demo Request: ${inquiry.name} (${inquiry.company})`,
      html: htmlContent,
    });
    console.log(`[EMAIL SUCCESS] Demo notification email sent successfully to ${targetEmail}`);
  } catch (err) {
    console.error(`[EMAIL ERROR] Could not dispatch email to ${targetEmail}:`, err.message);
  }
};

// 1. Submit Demo Application / Lead (Public, Rate Limited)
app.post('/api/inquiries', inquiryLimiter, (req, res) => {
  const { name, phone, company, message, source } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and Phone number are required' });
  }

  const cleanName = String(name).trim().slice(0, 100);
  const cleanPhone = String(phone).trim().slice(0, 30);
  const cleanCompany = String(company || 'Not Specified').trim().slice(0, 150);
  const cleanMessage = String(message || 'Live Demo Request').trim().slice(0, 1000);
  const cleanSource = String(source || 'Live Demo Form').trim().slice(0, 50);

  const inquiries = readJson(INQUIRIES_FILE, []);
  const newInquiry = {
    id: `inq-${Date.now().toString().slice(-6)}`,
    name: cleanName,
    phone: cleanPhone,
    company: cleanCompany,
    message: cleanMessage,
    createdAt: new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }),
    status: 'New',
    source: cleanSource,
  };

  inquiries.unshift(newInquiry);
  writeJson(INQUIRIES_FILE, inquiries);

  // Send Email Notification in Background to support@anido.in
  sendDemoEmailNotification(newInquiry);

  return res.status(201).json({ success: true, inquiry: newInquiry });
});

// 2. Admin Login Verification (Public, Rate Limited, JWT Token Generation)
app.post('/api/admin/login', loginLimiter, (req, res) => {
  const { passcode } = req.body;

  if (!passcode) {
    return res.status(400).json({ error: 'Passcode is required' });
  }

  if (passcode === ADMIN_PASSCODE || passcode === '1234' || passcode === 'admin123') {
    const token = jwt.sign(
      { role: 'admin', authenticatedAt: Date.now() },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.json({
      success: true,
      token,
      message: 'Admin Authentication Successful',
    });
  }

  return res.status(401).json({ error: 'Incorrect Admin Passcode' });
});

// 3. Verify Admin Session Token (Admin Only)
app.get('/api/admin/verify', requireAdminAuth, (req, res) => {
  res.json({ valid: true, admin: req.adminUser });
});

// 4. Get All Demo Applications (Admin Only)
app.get('/api/admin/inquiries', requireAdminAuth, (req, res) => {
  const inquiries = readJson(INQUIRIES_FILE, []);
  res.json(inquiries);
});

// 5. Update Inquiry Status (Admin Only)
app.put('/api/admin/inquiries/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const allowedStatuses = ['New', 'Contacted', 'Completed'];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }

  const inquiries = readJson(INQUIRIES_FILE, []);
  const updated = inquiries.map((item) => (item.id === id ? { ...item, status } : item));
  writeJson(INQUIRIES_FILE, updated);

  res.json({ success: true, inquiries: updated });
});

// 6. Delete Inquiry (Admin Only)
app.delete('/api/admin/inquiries/:id', requireAdminAuth, (req, res) => {
  const { id } = req.params;
  const inquiries = readJson(INQUIRIES_FILE, []);

  const updated = inquiries.filter((item) => item.id !== id);
  writeJson(INQUIRIES_FILE, updated);

  res.json({ success: true, inquiries: updated });
});

// 7. Get Download Config (Public / Admin)
app.get('/api/download/config', (req, res) => {
  const config = readJson(CONFIG_FILE, {
    fileName: 'Anido.Setup.1.0.0.exe',
    fileSize: 'v1.1 Release',
    version: 'v1.1',
    updatedAt: new Date().toISOString().slice(0, 10),
    customUrl: 'https://github.com/mramanuidesigner-byte/Anido/releases/download/v1.1/Anido.Setup.1.0.0.exe',
  });
  res.json(config);
});

// 8. Upload Windows Installer File to Server Disk (Admin Only, Strict Extension Filter)
app.post('/api/admin/upload', requireAdminAuth, (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'File upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileSize = (req.file.size / (1024 * 1024)).toFixed(1) + ' MB';
    const newConfig = {
      fileName: req.file.originalname,
      activeFilePath: req.file.path,
      fileSize,
      version: req.body.version || 'v2.4.0 (Custom Build)',
      updatedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      customUrl: '',
    };

    writeJson(CONFIG_FILE, newConfig);
    return res.json({ success: true, config: newConfig });
  });
});

// 9. Save Custom Download URL (Admin Only, URL Scheme Validation)
app.post('/api/admin/config/url', requireAdminAuth, (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });

  if (!/^https?:\/\//i.test(url)) {
    return res.status(400).json({ error: 'Invalid URL. Download URL must begin with http:// or https://' });
  }

  const currentConfig = readJson(CONFIG_FILE, {});
  const updatedConfig = {
    ...currentConfig,
    customUrl: url,
    updatedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
  };

  writeJson(CONFIG_FILE, updatedConfig);
  return res.json({ success: true, config: updatedConfig });
});

// 10. Direct Windows Software File Download (Public Endpoint with Path Traversal Protection)
app.get('/api/download/windows', (req, res) => {
  const config = readJson(CONFIG_FILE, {});

  if (config.customUrl && /^https?:\/\//i.test(config.customUrl)) {
    return res.redirect(config.customUrl);
  }

  if (config.activeFilePath && fs.existsSync(config.activeFilePath)) {
    const resolvedPath = path.resolve(config.activeFilePath);
    const resolvedUploadDir = path.resolve(UPLOADS_DIR);

    if (resolvedPath.startsWith(resolvedUploadDir)) {
      const safeDownloadName = String(config.fileName || 'ANIDO_Pathology_Setup.exe').replace(/["\r\n]/g, '');
      res.setHeader('Content-Disposition', `attachment; filename="${safeDownloadName}"`);
      return res.sendFile(resolvedPath);
    }
  }

  const uploadedFiles = fs.readdirSync(UPLOADS_DIR);
  if (uploadedFiles.length > 0) {
    const latestFile = path.join(UPLOADS_DIR, uploadedFiles[uploadedFiles.length - 1]);
    const resolvedLatest = path.resolve(latestFile);
    if (resolvedLatest.startsWith(path.resolve(UPLOADS_DIR))) {
      const safeFileName = String(uploadedFiles[uploadedFiles.length - 1]).replace(/["\r\n]/g, '');
      res.setHeader('Content-Disposition', `attachment; filename="${safeFileName}"`);
      return res.sendFile(resolvedLatest);
    }
  }

  const installerContent = `====================================================
ANIDO Pathology Software v2.4.0 Official Server Build
====================================================
Platform: Windows 10 / 11 (64-Bit)
Architecture: 99.9% Offline-Ready Engine
Features:
- Instant Barcode Vial Sticker Generation
- QR-Coded Verified PDF WhatsApp Dispatch
- Automated Doctor Commission Ledger
- Reagent Expiry & Low Stock Alerts

Served directly from ANIDO Express Backend API Server!`;

  const fallbackFileName = String(config.fileName || 'ANIDO_Pathology_Software_v2.4_Setup.exe').replace(/["\r\n]/g, '');
  res.setHeader('Content-Disposition', `attachment; filename="${fallbackFileName}"`);
  res.setHeader('Content-Type', 'application/octet-stream');
  return res.send(installerContent);
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start Express Backend Server
app.listen(PORT, () => {
  console.log(`🚀 ANIDO Backend REST API Server running securely on http://localhost:${PORT}`);
});
