'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FollowUpWithPatient } from '../types';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { FollowUpTimeline } from './FollowUpTimeline';
import { FollowUpService } from '../services/followup.service';
import {
  X,
  Phone,
  MessageCircle,
  Calendar,
  Clock,
  User,
  Stethoscope,
  CheckCircle2,
  CalendarDays,
  Check,
  AlertTriangle,
} from 'lucide-react';

export interface FollowUpDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  followUp: FollowUpWithPatient | null;
  onRefresh?: () => void;
  onCall?: (f: FollowUpWithPatient) => void;
  onWhatsApp?: (f: FollowUpWithPatient) => void;
  onReschedule?: (f: FollowUpWithPatient) => void;
}

export const FollowUpDetailDrawer: React.FC<FollowUpDetailDrawerProps> = ({
  isOpen,
  onClose,
  followUp,
  onRefresh,
  onCall,
  onWhatsApp,
  onReschedule,
}) => {
  if (!isOpen || !followUp) return null;

  const handleMarkComplete = async () => {
    await FollowUpService.updateStatus(followUp.id, 'Completed');
    if (onRefresh) onRefresh();
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'Urgent':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'High':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Medium':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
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
                    {(followUp.patient_name || 'P').charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{followUp.patient_name}</h3>
                    <p className="text-[11px] text-slate-500 font-medium">{followUp.treatment}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Scrollable Body */}
              <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-8rem)]">
                {/* Status & Priority Row */}
                <div className="flex items-center justify-between bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Priority & Status</span>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getPriorityStyle(followUp.priority)}`}>
                        {followUp.priority} Priority
                      </span>
                      <StatusBadge status={followUp.status} />
                    </div>
                  </div>

                  {followUp.status !== 'Completed' && (
                    <button
                      onClick={handleMarkComplete}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1 transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Complete</span>
                    </button>
                  )}
                </div>

                {/* Primary Call & WhatsApp Action Buttons */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => onCall?.(followUp)}
                    className="py-2.5 px-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Patient Now</span>
                  </button>
                  <button
                    onClick={() => onWhatsApp?.(followUp)}
                    className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Chat</span>
                  </button>
                </div>

                {/* Follow-up Details */}
                <div className="space-y-2 text-xs">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Follow-up Information</h4>
                  <div className="space-y-2 bg-white p-3.5 rounded-xl border border-slate-200/80">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Title</span>
                      <span className="font-bold text-slate-900 text-sm">{followUp.title}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Reminder Due Date</span>
                      <span className="font-semibold text-slate-800 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {followUp.due_date}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Contact Phone</span>
                      <span className="font-semibold text-slate-800">{followUp.patient_phone}</span>
                    </div>
                  </div>
                </div>

                {/* Notes & Doctor Remarks */}
                {followUp.notes && (
                  <div className="space-y-2 text-xs">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Call Logs & Doctor Notes</h4>
                    <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl text-slate-700 font-medium leading-relaxed whitespace-pre-line">
                      {followUp.notes}
                    </div>
                  </div>
                )}

                {/* Timeline */}
                <div className="pt-2 border-t border-slate-100">
                  <FollowUpTimeline followUp={followUp} />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <button
                onClick={() => onReschedule?.(followUp)}
                className="w-full py-2.5 px-3 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <CalendarDays className="w-4 h-4 text-sky-600" />
                <span>Reschedule Follow-up Date</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
