'use client';

import { useState, useEffect, useCallback } from 'react';
import { SettingsService, DEFAULT_GENERAL_SETTINGS, DEFAULT_DOCTOR_PROFILE, DEFAULT_APPOINTMENT_RULES, DEFAULT_BUSINESS_HOURS, DEFAULT_HOLIDAYS, DEFAULT_BRANDING, DEFAULT_NOTIFICATIONS } from '../services/settings.service';
import {
  SettingsTabKey,
  GeneralSettings,
  DoctorProfile,
  AppointmentRules,
  DaySchedule,
  HolidayItem,
  BrandingConfig,
  NotificationPreferences,
  Profile,
  SaveStatus,
} from '../types';
import { useRealtimeSubscription } from '@/features/shared/hooks/useRealtime';

export function useSettings() {
  const [activeTab, setActiveTab] = useState<SettingsTabKey>('general');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Settings State
  const [general, setGeneral] = useState<GeneralSettings>(DEFAULT_GENERAL_SETTINGS);
  const [doctor, setDoctor] = useState<DoctorProfile>(DEFAULT_DOCTOR_PROFILE);
  const [appointment, setAppointment] = useState<AppointmentRules>(DEFAULT_APPOINTMENT_RULES);
  const [businessHours, setBusinessHours] = useState<DaySchedule[]>(DEFAULT_BUSINESS_HOURS);
  const [holidays, setHolidays] = useState<HolidayItem[]>(DEFAULT_HOLIDAYS);
  const [branding, setBranding] = useState<BrandingConfig>(DEFAULT_BRANDING);
  const [notifications, setNotifications] = useState<NotificationPreferences>(DEFAULT_NOTIFICATIONS);
  const [adminProfile, setAdminProfile] = useState<Profile | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const fetchAllSettings = useCallback(async () => {
    setIsLoading(true);
    try {
      const [
        generalRes,
        doctorRes,
        appointmentRes,
        hoursRes,
        holidaysRes,
        brandingRes,
        notificationsRes,
        profileRes,
      ] = await Promise.all([
        SettingsService.getSettingKey('general_info', DEFAULT_GENERAL_SETTINGS),
        SettingsService.getSettingKey('doctor_profile', DEFAULT_DOCTOR_PROFILE),
        SettingsService.getSettingKey('appointment_rules', DEFAULT_APPOINTMENT_RULES),
        SettingsService.getSettingKey('business_hours', DEFAULT_BUSINESS_HOURS),
        SettingsService.getSettingKey('holiday_schedule', DEFAULT_HOLIDAYS),
        SettingsService.getSettingKey('branding_config', DEFAULT_BRANDING),
        SettingsService.getSettingKey('notification_preferences', DEFAULT_NOTIFICATIONS),
        SettingsService.getAdminProfile(),
      ]);

      if (generalRes.success && generalRes.data) setGeneral(generalRes.data);
      if (doctorRes.success && doctorRes.data) setDoctor(doctorRes.data);
      if (appointmentRes.success && appointmentRes.data) setAppointment(appointmentRes.data);
      if (hoursRes.success && hoursRes.data) setBusinessHours(hoursRes.data);
      if (holidaysRes.success && holidaysRes.data) setHolidays(holidaysRes.data);
      if (brandingRes.success && brandingRes.data) setBranding(brandingRes.data);
      if (notificationsRes.success && notificationsRes.data) setNotifications(notificationsRes.data);
      if (profileRes.success && profileRes.data) setAdminProfile(profileRes.data);
    } catch (err) {
      console.error('Error fetching settings:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllSettings();
  }, [fetchAllSettings]);

  // Realtime subscription to `clinic_settings` and `profiles` tables
  useRealtimeSubscription('clinic_settings', () => {
    fetchAllSettings();
  });

  useRealtimeSubscription('profiles', () => {
    fetchAllSettings();
  });

  // Save Handlers for each section
  const saveSection = async <T>(key: string, data: T, updateLocalState: (val: T) => void) => {
    setSaveStatus('saving');
    const res = await SettingsService.saveSettingKey(key, data);
    if (res.success) {
      updateLocalState(data);
      setSaveStatus('saved');
      showToast('Settings saved successfully');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } else {
      setSaveStatus('error');
      showToast(res.error || 'Failed to save settings');
    }
  };

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    isLoading,
    saveStatus,
    toastMessage,
    showToast,
    general,
    setGeneral,
    doctor,
    setDoctor,
    appointment,
    setAppointment,
    businessHours,
    setBusinessHours,
    holidays,
    setHolidays,
    branding,
    setBranding,
    notifications,
    setNotifications,
    adminProfile,
    setAdminProfile,
    saveGeneral: (data: GeneralSettings) => saveSection('general_info', data, setGeneral),
    saveDoctor: (data: DoctorProfile) => saveSection('doctor_profile', data, setDoctor),
    saveAppointment: (data: AppointmentRules) => saveSection('appointment_rules', data, setAppointment),
    saveHours: (data: DaySchedule[]) => saveSection('business_hours', data, setBusinessHours),
    saveHolidays: (data: HolidayItem[]) => saveSection('holiday_schedule', data, setHolidays),
    saveBranding: (data: BrandingConfig) => saveSection('branding_config', data, setBranding),
    saveNotifications: (data: NotificationPreferences) => saveSection('notification_preferences', data, setNotifications),
    refresh: fetchAllSettings,
  };
}
