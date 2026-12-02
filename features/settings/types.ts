import { Database } from '@/types/database.types';

export type ClinicSetting = Database['public']['Tables']['clinic_settings']['Row'];
export type Profile = Database['public']['Tables']['profiles']['Row'];

export type SettingsTabKey =
  | 'general'
  | 'doctor'
  | 'appointment'
  | 'hours'
  | 'holidays'
  | 'branding'
  | 'notifications'
  | 'security'
  | 'account';

export interface GeneralSettings {
  clinicName: string;
  tagline: string;
  description: string;
  phone: string;
  emergencyPhone: string;
  email: string;
  whatsapp: string;
  website: string;
  address: string;
  googleMapsUrl: string;
  googleReviewUrl: string;
}

export interface DoctorProfile {
  doctorName: string;
  qualification: string;
  experienceYears: number;
  specialization: string;
  biography: string;
  languages: string;
  consultationFee: number;
  availableDays: string;
  availableHours: string;
  socialLinks: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };
}

export interface AppointmentRules {
  durationMinutes: number;
  bufferMinutes: number;
  maxPerDay: number;
  advanceBookingLimitDays: number;
  minNoticeHours: number;
  cancellationPolicy: string;
  reschedulePolicy: string;
  slotIntervalMinutes: number;
}

export interface DaySchedule {
  day: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  breakStart?: string;
  breakEnd?: string;
}

export interface HolidayItem {
  id: string;
  date: string;
  title: string;
  type: 'Public Holiday' | 'Personal Leave' | 'Clinic Maintenance' | 'Closed Day';
}

export interface BrandingConfig {
  clinicLogoUrl: string;
  dashboardLogoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
}

export interface NotificationPreferences {
  emailConfirmation: boolean;
  clinicAlerts: boolean;
  contactFormEmail: boolean;
  followUpReminders: boolean;
  dashboardNotifications: boolean;
  smsNotifications: boolean;
  whatsAppNotifications: boolean;
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';
