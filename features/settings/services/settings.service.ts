import { supabaseClient } from '@/lib/supabase/client';
import { ApiResponse } from '@/types/database.types';
import {
  GeneralSettings,
  DoctorProfile,
  AppointmentRules,
  DaySchedule,
  HolidayItem,
  BrandingConfig,
  NotificationPreferences,
  Profile,
} from '../types';

export class SettingsService {
  // Generic getter for settings keys from `clinic_settings` table
  static async getSettingKey<T>(key: string, defaultValue: T): Promise<ApiResponse<T>> {
    try {
      const { data, error } = await supabaseClient
        .from('clinic_settings')
        .select('setting_value')
        .eq('setting_key', key)
        .maybeSingle();

      if (error) return { success: false, error: error.message };
      if (!data) return { success: true, data: defaultValue };

      return { success: true, data: data.setting_value as T };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : `Failed to fetch setting ${key}`;
      return { success: false, error: message };
    }
  }

  // Generic updater for settings keys in `clinic_settings` table
  static async saveSettingKey<T>(key: string, value: T): Promise<ApiResponse<T>> {
    try {
      const { data, error } = await supabaseClient
        .from('clinic_settings')
        .upsert(
          {
            setting_key: key,
            setting_value: value as any,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'setting_key' }
        )
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data: value };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : `Failed to save setting ${key}`;
      return { success: false, error: message };
    }
  }

  // Get Admin Profile from `profiles` table
  static async getAdminProfile(): Promise<ApiResponse<Profile>> {
    try {
      const { data: userData } = await supabaseClient.auth.getUser();
      if (!userData.user) return { success: false, error: 'User not authenticated' };

      const { data, error } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', userData.user.id)
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch admin profile';
      return { success: false, error: message };
    }
  }

  // Update Admin Profile in `profiles` table
  static async updateAdminProfile(
    profile: Partial<Profile>
  ): Promise<ApiResponse<Profile>> {
    try {
      const { data: userData } = await supabaseClient.auth.getUser();
      if (!userData.user) return { success: false, error: 'User not authenticated' };

      const { data, error } = await supabaseClient
        .from('profiles')
        .update({ ...profile, updated_at: new Date().toISOString() })
        .eq('id', userData.user.id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update admin profile';
      return { success: false, error: message };
    }
  }

  // Update Admin Password in Supabase Auth
  static async updatePassword(newPassword: string): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.auth.updateUser({
        password: newPassword,
      });

      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update password';
      return { success: false, error: message };
    }
  }
}

// Default Configurations
export const DEFAULT_GENERAL_SETTINGS: GeneralSettings = {
  clinicName: 'Élite Dental Atelier',
  tagline: 'Precision Dentistry & Aesthetic Excellence',
  description: 'Premier dental boutique delivering world-class cosmetic and restorative dentistry.',
  phone: '+1 (555) 234-5678',
  emergencyPhone: '+1 (555) 999-0000',
  email: 'concierge@elitedental.com',
  whatsapp: '+15552345678',
  website: 'https://elitedental.com',
  address: '742 Fifth Avenue, Suite 1200, New York, NY 10019',
  googleMapsUrl: 'https://maps.google.com',
  googleReviewUrl: 'https://g.page/r/elitedental/review',
};

export const DEFAULT_DOCTOR_PROFILE: DoctorProfile = {
  doctorName: 'Dr. Sarah Mitchell, DDS',
  qualification: 'DDS, Harvard School of Dental Medicine',
  experienceYears: 14,
  specialization: 'Cosmetic Dentistry & Implantology',
  biography: 'Dr. Sarah Mitchell is a renowned cosmetic dentist specializing in porcelain veneers and full mouth rehabilitation.',
  languages: 'English, French, Spanish',
  consultationFee: 250,
  availableDays: 'Monday - Saturday',
  availableHours: '9:00 AM - 6:00 PM',
  socialLinks: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
  },
};

export const DEFAULT_APPOINTMENT_RULES: AppointmentRules = {
  durationMinutes: 45,
  bufferMinutes: 15,
  maxPerDay: 16,
  advanceBookingLimitDays: 60,
  minNoticeHours: 4,
  cancellationPolicy: '24 hours notice required for cancellation without fee.',
  reschedulePolicy: 'Rescheduling allowed up to 12 hours prior to scheduled appointment.',
  slotIntervalMinutes: 30,
};

export const DEFAULT_BUSINESS_HOURS: DaySchedule[] = [
  { day: 'Monday', isOpen: true, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { day: 'Tuesday', isOpen: true, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { day: 'Wednesday', isOpen: true, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { day: 'Thursday', isOpen: true, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { day: 'Friday', isOpen: true, openTime: '09:00', closeTime: '18:00', breakStart: '13:00', breakEnd: '14:00' },
  { day: 'Saturday', isOpen: true, openTime: '09:00', closeTime: '15:00', breakStart: '12:00', breakEnd: '12:30' },
  { day: 'Sunday', isOpen: false, openTime: '09:00', closeTime: '18:00' },
];

export const DEFAULT_HOLIDAYS: HolidayItem[] = [
  { id: 'h1', date: '2026-12-25', title: 'Christmas Day', type: 'Public Holiday' },
  { id: 'h2', date: '2026-01-01', title: 'New Year\'s Day', type: 'Public Holiday' },
];

export const DEFAULT_BRANDING: BrandingConfig = {
  clinicLogoUrl: '/logo.png',
  dashboardLogoUrl: '/logo.png',
  primaryColor: '#0284c7',
  secondaryColor: '#0f172a',
  accentColor: '#38bdf8',
};

export const DEFAULT_NOTIFICATIONS: NotificationPreferences = {
  emailConfirmation: true,
  clinicAlerts: true,
  contactFormEmail: true,
  followUpReminders: true,
  dashboardNotifications: true,
  smsNotifications: false,
  whatsAppNotifications: true,
};
