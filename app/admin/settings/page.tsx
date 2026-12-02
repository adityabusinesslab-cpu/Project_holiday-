'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '@/features/settings/hooks/useSettings';
import { SettingsNavTabs } from '@/features/settings/components/SettingsNavTabs';
import { GeneralSettingsForm } from '@/features/settings/components/GeneralSettingsForm';
import { DoctorProfileForm } from '@/features/settings/components/DoctorProfileForm';
import { AppointmentRulesForm } from '@/features/settings/components/AppointmentRulesForm';
import { BusinessHoursEditor } from '@/features/settings/components/BusinessHoursEditor';
import { HolidayManagement } from '@/features/settings/components/HolidayManagement';
import { BrandingConfigForm } from '@/features/settings/components/BrandingConfigForm';
import { NotificationsForm } from '@/features/settings/components/NotificationsForm';
import { SecuritySettingsForm } from '@/features/settings/components/SecuritySettingsForm';
import { AccountProfileForm } from '@/features/settings/components/AccountProfileForm';
import { CheckCircle2 } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function AdminSettingsPage() {
  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    isLoading,
    saveStatus,
    toastMessage,
    general,
    doctor,
    appointment,
    businessHours,
    holidays,
    branding,
    notifications,
    adminProfile,
    saveGeneral,
    saveDoctor,
    saveAppointment,
    saveHours,
    saveHolidays,
    saveBranding,
    saveNotifications,
    refresh,
  } = useSettings();

  // Handle keyword search jumping across tabs
  React.useEffect(() => {
    if (!searchQuery) return;
    const q = searchQuery.toLowerCase();
    if (q.includes('doctor') || q.includes('spec') || q.includes('fee')) setActiveTab('doctor');
    else if (q.includes('hour') || q.includes('open') || q.includes('close')) setActiveTab('hours');
    else if (q.includes('holid') || q.includes('leave') || q.includes('vacation')) setActiveTab('holidays');
    else if (q.includes('rule') || q.includes('duration') || q.includes('cancel')) setActiveTab('appointment');
    else if (q.includes('brand') || q.includes('logo') || q.includes('color')) setActiveTab('branding');
    else if (q.includes('notify') || q.includes('email') || q.includes('sms')) setActiveTab('notifications');
    else if (q.includes('pass') || q.includes('secu') || q.includes('session')) setActiveTab('security');
    else if (q.includes('account') || q.includes('profile')) setActiveTab('account');
    else if (q.includes('phone') || q.includes('name') || q.includes('address')) setActiveTab('general');
  }, [searchQuery, setActiveTab]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 select-none max-w-5xl"
    >
      {/* Toast Notification Alert Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 right-6 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl border border-slate-800 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clinic Settings & Configuration</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-700 border border-sky-200">
              Live Realtime Sync
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Central control panel for operating hours, doctor profiles, booking rules, and security.
          </p>
        </div>
      </motion.div>

      {/* Navigation Tabs Bar */}
      <motion.div variants={itemVariants}>
        <SettingsNavTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          saveStatus={saveStatus}
        />
      </motion.div>

      {/* Tab Contents */}
      <motion.div variants={itemVariants}>
        {activeTab === 'general' && (
          <GeneralSettingsForm initialData={general} onSave={saveGeneral} />
        )}
        {activeTab === 'doctor' && (
          <DoctorProfileForm initialData={doctor} onSave={saveDoctor} />
        )}
        {activeTab === 'appointment' && (
          <AppointmentRulesForm initialData={appointment} onSave={saveAppointment} />
        )}
        {activeTab === 'hours' && (
          <BusinessHoursEditor initialData={businessHours} onSave={saveHours} />
        )}
        {activeTab === 'holidays' && (
          <HolidayManagement initialData={holidays} onSave={saveHolidays} />
        )}
        {activeTab === 'branding' && (
          <BrandingConfigForm initialData={branding} onSave={saveBranding} />
        )}
        {activeTab === 'notifications' && (
          <NotificationsForm initialData={notifications} onSave={saveNotifications} />
        )}
        {activeTab === 'security' && <SecuritySettingsForm />}
        {activeTab === 'account' && (
          <AccountProfileForm initialData={adminProfile} onSuccess={refresh} />
        )}
      </motion.div>
    </motion.div>
  );
}
