# Élite Dental Atelier & Management System

> **Premier Dental Boutique & Enterprise Clinic Management Platform**  
> *Built with Next.js 14 (App Router), TailwindCSS, Supabase PostgreSQL, Supabase Realtime, Zod, and Resend API.*

---

## 🌟 Platform Highlights

- **Public Dental Clinic Website**: High-converting responsive landing pages for porcelain veneers, computer-guided implants, Invisalign, full-mouth rehab, online appointment booking, contact inquiries, and blog articles.
- **Realtime Admin Dashboard**: Live KPI metrics (revenue, patient count, pending bookings, follow-up alerts) synchronized instantly across devices via Supabase Realtime without manual refresh.
- **Appointment Management System**: Multi-filtering, slide-over detail drawer, clinical notes editor, status updates (Pending, Confirmed, Completed, Cancelled), bulk operations, and CSV exports.
- **Patient Management Directory**: Complete patient records, medical history, allergies, prescription logs, and appointment history.
- **Smart Follow-up Management System**: Auto-detects Overdue and Due-Today follow-ups, features post-call summary logging modals (`Patient Answered`, `No Answer`, `Busy`, `Voicemail`), and direct WhatsApp checkup links.
- **Clinic Settings & Configuration**: Central control panel with 9 SaaS tabs (General Info, Doctor Credentials, Appointment Rules, Weekly Business Hours, Holiday Schedule Manager, Branding Theme, Notifications, Security, Admin Account).
- **Communication & Notification System**: Slide-over Notification Center Drawer, unread badge counter, live system activity audit trail, and automated responsive HTML transactional emails via Resend.
- **Enterprise DevSecOps Security**: OWASP Top 10 security controls, HTTP security headers (`X-Frame-Options: DENY`, `CSP`, `HSTS`), input sanitization, and structured audit logging.

---

## 📚 Documentation Directory

- **[Deployment Guide](file:///c:/Users/Abhinav/OneDrive/Desktop/Dental%20admin/docs/DEPLOYMENT_GUIDE.md)**: Instructions for Vercel, Hostinger VPS, DNS setup (`doctorclinic.com`), and Supabase production.
- **[Client Handover Manual](file:///c:/Users/Abhinav/OneDrive/Desktop/Dental%20admin/docs/CLIENT_HANDOVER_GUIDE.md)**: Non-technical manual for clinic administrators, reception staff, and doctors.
- **[Agency Technical Architecture Blueprint](file:///c:/Users/Abhinav/OneDrive/Desktop/Dental%20admin/docs/AGENCY_TECHNICAL_GUIDE.md)**: Technical guide for Growth Sahayta engineers covering schema design and scalability.
- **[Security & Disaster Recovery Playbook](file:///c:/Users/Abhinav/OneDrive/Desktop/Dental%20admin/docs/SECURITY_AND_DISASTER_RECOVERY.md)**: Security matrix, disaster recovery, and backup strategies.

---

## 🚀 Quick Start Guide

### 1. Installation
```bash
git clone <repository-url>
cd dental-admin
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and add your Supabase and Resend credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://yftudklziamoxyjeeytd.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_iYWpzhB7AdCfWF_ysA83GA_Afp-p2C9
```

### 3. Run Local Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 4. Build Verification & Typecheck
```bash
npm run typecheck   # TypeScript check (0 errors)
npm run build       # Next.js production build compilation
```

---

## 🛡️ License & Agency Ownership

Designed & Developed by **Growth Sahayta** for **Élite Dental Clinic & Atelier**. All Rights Reserved.
