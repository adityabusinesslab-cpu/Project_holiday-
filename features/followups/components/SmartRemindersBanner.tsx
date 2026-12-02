'use client';

import React from 'react';
import { FollowUpWithPatient } from '../types';
import { AlertCircle, Phone, Clock, ArrowRight } from 'lucide-react';

export interface SmartRemindersBannerProps {
  followUps: FollowUpWithPatient[];
  onCall: (f: FollowUpWithPatient) => void;
  onView: (f: FollowUpWithPatient) => void;
}

export const SmartRemindersBanner: React.FC<SmartRemindersBannerProps> = ({
  followUps,
  onCall,
  onView,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  // High priority items: Overdue, Due Today, or Priority Urgent/High
  const urgentItems = followUps.filter(
    (f) =>
      f.status !== 'Completed' &&
      f.status !== 'Cancelled' &&
      (f.due_date <= todayStr || f.priority === 'Urgent' || f.priority === 'High')
  );

  if (urgentItems.length === 0) return null;

  const topUrgent = urgentItems[0];

  return (
    <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm select-none">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
          <AlertCircle className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-amber-900 text-sm">Smart Reminder Alert</h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-200 text-amber-900">
              {urgentItems.length} Urgent Action{urgentItems.length > 1 ? 's' : ''} Needed
            </span>
          </div>
          <p className="text-xs text-amber-800 font-medium mt-0.5">
            <span className="font-bold">{topUrgent.patient_name}</span> ({topUrgent.treatment}) —{' '}
            <span className="italic">"{topUrgent.title}"</span> is due for post-op checkup ({topUrgent.due_date}).
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        <button
          onClick={() => onCall(topUrgent)}
          className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call Patient Now</span>
        </button>
        <button
          onClick={() => onView(topUrgent)}
          className="px-3 py-2 bg-white/80 hover:bg-white text-amber-900 border border-amber-200 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
