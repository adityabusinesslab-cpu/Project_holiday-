'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Patient } from '../types';
import { X, User, Phone, Mail, MapPin, HeartPulse } from 'lucide-react';

export interface PatientDetailDrawerProps {
  patient: Patient | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (patient: Patient) => void;
}

export const PatientDetailDrawer: React.FC<PatientDetailDrawerProps> = ({
  patient,
  isOpen,
  onClose,
  onEdit,
}) => {
  if (!isOpen || !patient) return null;

  const historyList = patient.medical_history
    ? patient.medical_history.split(',').map((h) => h.trim()).filter(Boolean)
    : [];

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

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-200"
          >
            {/* Header */}
            <div>
              <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-sky-600" />
                  <h3 className="font-bold text-slate-900 text-sm">Patient Profile File</h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Profile Details Content */}
              <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-8rem)]">
                {/* Patient Header Box */}
                <div className="flex items-center gap-4 p-4 bg-sky-50/50 rounded-xl border border-sky-100">
                  <div className="w-12 h-12 rounded-full bg-sky-600 text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-xs">
                    {patient.full_name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">{patient.full_name}</h4>
                    <span className="text-xs text-slate-500 font-medium block">
                      Registered: {new Date(patient.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Contact Coordinates */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Contact Coordinates</h4>
                  <div className="space-y-2 text-xs font-medium text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>{patient.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>{patient.email}</span>
                    </div>
                    {patient.address && (
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                        <span>{patient.address}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Demographics */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Demographics</h4>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                      <span className="text-[11px] text-slate-400 font-medium block">Gender</span>
                      <span className="font-bold text-slate-900">{patient.gender || 'Not Specified'}</span>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                      <span className="text-[11px] text-slate-400 font-medium block">Status</span>
                      <span className="font-bold text-emerald-600">{patient.status || 'Active'}</span>
                    </div>
                  </div>
                </div>

                {/* Medical History Tags */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <HeartPulse className="w-4 h-4 text-amber-600" />
                    <span>Medical Conditions / History</span>
                  </h4>
                  {historyList.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {historyList.map((m, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 font-medium italic">No prior medical alerts logged.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Footer Action */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  onClose();
                  onEdit(patient);
                }}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-all shadow-xs"
              >
                Edit Patient Info
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
