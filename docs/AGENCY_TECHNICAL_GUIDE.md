# GROWTH SAHAYTA AGENCY TECHNICAL ARCHITECTURE BLUEPRINT
## Élite Dental Clinic Management System

---

## 1. Executive Summary & Tech Stack

This document serves as the internal technical reference manual for **Growth Sahayta** software architects, DevSecOps engineers, and agency developers maintaining or extending the **Élite Dental Clinic** platform.

### Core Technology Stack:
- **Framework**: Next.js 14.2.18 (App Router, Server Components & Client Components)
- **Styling**: TailwindCSS with CSS custom properties & Framer Motion animations
- **Database & Auth**: Supabase PostgreSQL + Supabase SSR Authentication + Supabase Realtime
- **Validation**: Zod schema validation + React Hook Form
- **Transactional Email**: Resend API (`lib/resend.ts`)
- **Icons**: Lucide React

---

## 2. Directory Architecture

```
dental-admin/
├── app/                        # Next.js App Router Routes
│   ├── (public)/               # Public website routes (Home, Services, Book, Contact, Blog)
│   ├── admin/                  # Protected Admin Portal routes
│   │   ├── login/              # Auth page
│   │   ├── dashboard/          # Realtime Dashboard Overview
│   │   ├── appointments/       # Appointment Management System
│   │   ├── patients/           # Patient Management Directory
│   │   ├── follow-ups/         # Smart Follow-up System
│   │   └── settings/           # Clinic Settings & Operating Configuration
│   ├── api/                    # Server API Route handlers
│   ├── globals.css             # Tailwind directives & theme tokens
│   └── layout.tsx              # Root HTML Layout & JSON-LD schema
├── components/                 # Global UI & Admin Components
│   ├── admin/                  # Header, Sidebar, SearchBar, StatsCard, Table, Modals
│   ├── layout/                 # Navbar, Footer
│   └── ui/                     # Toast notifications
├── features/                   # Feature-based modular architecture
│   ├── appointments/           # Services, Hooks, Components, Validation schemas
│   ├── authentication/         # Auth services, LoginForm, Modals
│   ├── dashboard/              # Metrics calculations & Overview cards
│   ├── followups/              # Follow-up service layer & Call Summary modal
│   ├── patients/               # Patient directory service layer & Detail Drawer
│   ├── settings/               # Clinic settings service layer & 9 SaaS tab forms
│   └── shared/                 # Notification center, Realtime hooks, Communication service
├── lib/                        # Infrastructure helpers (Supabase, Resend, Logger, Sanitize)
├── types/                      # TypeScript database schemas & global interface contracts
└── docs/                       # System documentation & deployment guides
```

---

## 3. Database Schema & Foreign Key Relationships

The PostgreSQL database schema is hosted on Supabase:

```sql
-- 1. Profiles Table (Admin Users & Staff)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Patients Table
CREATE TABLE public.patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  date_of_birth DATE,
  gender TEXT,
  address TEXT,
  medical_history TEXT[],
  allergies TEXT[],
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Appointments Table
CREATE TABLE public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  treatment TEXT NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TEXT NOT NULL,
  preferred_doctor TEXT,
  status TEXT NOT NULL DEFAULT 'Pending',
  doctor_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Follow-ups Table
CREATE TABLE public.follow_ups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  treatment TEXT NOT NULL,
  due_date DATE NOT NULL,
  priority TEXT NOT NULL DEFAULT 'Medium',
  status TEXT NOT NULL DEFAULT 'Pending',
  notes TEXT,
  call_outcome TEXT,
  last_contacted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Clinic Settings Table
CREATE TABLE public.clinic_settings (
  setting_key TEXT PRIMARY KEY,
  setting_value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## 4. Scalability Roadmap for Future Client Extensions

This platform is structured for easy enterprise scalability without major refactoring:

1. **Multi-Doctor & Receptionist Roles**: Extend `profiles.role` to support `'doctor'`, `'receptionist'`, and `'staff'`, with standard RLS policies.
2. **Multi-Clinic Location Branches**: Add a `clinic_id UUID` column to `appointments` and `patients`.
3. **WhatsApp Business API Automation**: Replace static `wa.me` links with official Meta WhatsApp Cloud API webhooks.
4. **Online Payment Processing**: Integrate Stripe Checkout into `/book` API route for deposit collection.
