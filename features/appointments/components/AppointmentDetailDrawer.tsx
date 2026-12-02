'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Appointment } from '../types';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { AppointmentTimeline } from './AppointmentTimeline';
import { AppointmentService } from '../services/appointment.service';
import {
  X,
  Phone,
  Mail,
  Calendar,
  Clock,
  User,
  Stethoscope,
  FileText,
  CheckCircle2,
  CalendarDays,
  Edit,
  Save,
  Loader2,
  Check,
} from 'lucide-react';

export interface AppointmentDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
  onRefresh?: () => void;
  onEdit?: (apt: Appointment) => void;
  onReschedule?: (apt: Appointment) => void;
  onComplete?: (apt: Appointment) => void;
}

export const AppointmentDetailDrawer: React.FC<AppointmentDetailDrawerProps> = ({
  isOpen,
  onClose,
  appointment,
  onRefresh,
  onEdit,
  onReschedule,
  onComplete,
}) => {
  const [notes, setNotes] = useState<string>(appointment?.additional_notes || '');
  const [isSavingNotes, setIsSavingNotes] = useState(false);
  const [notesSaved, setNotesSaved] = useState(false);

  React.useEffect(() => {
    if (appointment) {
      setNotes(appointment.additional_notes || '');
    }
  }, [appointment]);

  if (!isOpen || !appointment) return null;

  const handleSaveNotes = async () => {
    setIsSavingNotes(true);
    const res = await AppointmentService.updateNotes(appointment.id, notes);
    setIsSavingNotes(false);
    if (res.success) {
      setNotesSaved(true);
      setTimeout(() => setNotesSaved(false), 3000);
      if (onRefresh) onRefresh();
    }
  };

  const handleConfirm = async () => {
    await AppointmentService.updateStatus(appointment.id, 'Confirmed');
    if (onRefresh) onRefresh();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
        />

        {/* Slide-over Drawer Panel */}
        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-200"
          >
            {/* Drawer Header */}
            <div>
              <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sky-100 border border-sky-200 text-sky-700 font-bold flex items-center justify-center text-sm">
                    {appointment.patient_name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{appointment.patient_name}</h3>
                    <p className="text-[11px] text-slate-500 font-medium">ID: #{appointment.id.substring(0, 8)}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-8rem)]">
                {/* Status & Quick Action Row */}
                <div className="flex items-center justify-between bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current Status</span>
                    <div>
                      <StatusBadge status={appointment.status} />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {appointment.status === 'Pending' && (
                      <button
                        onClick={handleConfirm}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1 transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Confirm</span>
                      </button>
                    )}
                    {appointment.status !== 'Completed' && (
                      <button
                        onClick={() => onComplete?.(appointment)}
                        className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1 transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Mark Complete</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Patient Contact Info */}
                <div className="space-y-2 text-xs">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Patient Contact</h4>
                  <div className="grid grid-cols-2 gap-3 bg-white p-3 rounded-xl border border-slate-200/80">
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-800">{appointment.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-800 truncate">{appointment.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="text-slate-600">
                        {appointment.age ? `${appointment.age} yrs` : 'Age N/A'} • {appointment.gender || 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Appointment Schedule Info */}
                <div className="space-y-2 text-xs">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Schedule & Doctor</h4>
                  <div className="space-y-2 bg-white p-3.5 rounded-xl border border-slate-200/80">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Treatment</span>
                      <span className="font-bold text-sky-700 text-sm">{appointment.treatment}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Doctor</span>
                      <span className="font-semibold text-slate-800 flex items-center gap-1">
                        <Stethoscope className="w-3.5 h-3.5 text-sky-600" />
                        {appointment.preferred_doctor || 'First Available'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Date & Time</span>
                      <span className="font-semibold text-slate-800 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {appointment.appointment_date} at {appointment.appointment_time}
                      </span>
                    </div>
                    {appointment.reason_for_visit && (
                      <div className="pt-2 border-t border-slate-100">
                        <span className="text-slate-400 text-[11px] block font-medium">Reason for Visit</span>
                        <p className="text-slate-700 mt-0.5">{appointment.reason_for_visit}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Doctor Internal Clinical Notes */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Internal Clinical Notes</h4>
                    <span className="text-[10px] text-slate-400 font-medium">(Doctor Confidential)</span>
                  </div>
                  <div className="space-y-2">
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add private clinical notes, medication, or observations..."
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                    />
                    <div className="flex items-center justify-between">
                      {notesSaved && (
                        <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Clinical note saved
                        </span>
                      )}
                      <button
                        onClick={handleSaveNotes}
                        disabled={isSavingNotes}
                        className="ml-auto px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors disabled:opacity-60"
                      >
                        {isSavingNotes ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Save className="w-3.5 h-3.5" />
                        )}
                        <span>Save Note</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Audit Timeline */}
                <div className="pt-2 border-t border-slate-100">
                  <AppointmentTimeline appointment={appointment} />
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <button
                onClick={() => onReschedule?.(appointment)}
                className="flex-1 py-2 px-3 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <CalendarDays className="w-3.5 h-3.5 text-sky-600" />
                <span>Reschedule</span>
              </button>
              <button
                onClick={() => onEdit?.(appointment)}
                className="flex-1 py-2 px-3 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Edit className="w-3.5 h-3.5 text-blue-600" />
                <span>Edit Full Info</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
