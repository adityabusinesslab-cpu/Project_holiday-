'use client';

import React, { useState } from 'react';
import { NotificationPreferences } from '../types';
import { Save, Bell, Mail, MessageSquare, Smartphone } from 'lucide-react';

export interface NotificationsFormProps {
  initialData: NotificationPreferences;
  onSave: (data: NotificationPreferences) => void;
}

export const NotificationsForm: React.FC<NotificationsFormProps> = ({ initialData, onSave }) => {
  const [prefs, setPrefs] = useState<NotificationPreferences>(initialData);

  React.useEffect(() => {
    setPrefs(initialData);
  }, [initialData]);

  const toggle = (key: keyof NotificationPreferences) => {
    const updated = { ...prefs, [key]: !prefs[key] };
    setPrefs(updated);
    onSave(updated);
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-sky-600" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Notification Preferences</h3>
            <p className="text-xs text-slate-500 font-medium">Control automated email receipts, follow-up alerts, and doctor dashboard notifications.</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 text-xs font-medium">
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-sky-600 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block">Patient Appointment Email Confirmations</span>
              <span className="text-slate-500">Automatically send confirmation emails to patients via Resend API when booked.</span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.emailConfirmation}
            onChange={() => toggle('emailConfirmation')}
            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
          />
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block">Clinic Admin Email Notifications</span>
              <span className="text-slate-500">Receive email alerts on clinic mailbox when a new appointment is booked.</span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.clinicAlerts}
            onChange={() => toggle('clinicAlerts')}
            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
          />
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <MessageSquare className="w-4 h-4 text-blue-600 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block">Contact Form Messages Email</span>
              <span className="text-slate-500">Forward website inquiry submissions to clinic email immediately.</span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.contactFormEmail}
            onChange={() => toggle('contactFormEmail')}
            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
          />
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-4 h-4 text-amber-600 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block">Smart Follow-up Reminders</span>
              <span className="text-slate-500">Highlight due and overdue patient follow-up alerts in the dashboard.</span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.followUpReminders}
            onChange={() => toggle('followUpReminders')}
            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
          />
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Smartphone className="w-4 h-4 text-purple-600 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block">WhatsApp Post-Op Checkups</span>
              <span className="text-slate-500">Enable direct WhatsApp checkup link triggers in follow-up management.</span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={prefs.whatsAppNotifications}
            onChange={() => toggle('whatsAppNotifications')}
            className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
