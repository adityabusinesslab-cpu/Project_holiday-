'use client';

import React from 'react';
import { StatusBadge } from './StatusBadge';
import { FollowUp } from '@/features/followups/types';
import { Calendar, AlertCircle } from 'lucide-react';

export interface FollowUpCardProps {
  followUp: FollowUp;
  onStatusToggle?: (id: string, currentStatus: FollowUp['status']) => void;
}

export const FollowUpCard: React.FC<FollowUpCardProps> = ({ followUp, onStatusToggle }) => {
  const priorityStyles = {
    Low: 'text-slate-500 bg-slate-100',
    Medium: 'text-blue-700 bg-blue-50',
    High: 'text-amber-700 bg-amber-50',
    Urgent: 'text-rose-700 bg-rose-50',
  };

  return (
    <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 flex items-start justify-between gap-4">
      <div className="space-y-1.5 flex-1">
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${priorityStyles[followUp.priority]}`}>
            {followUp.priority} Priority
          </span>
          <StatusBadge status={followUp.status} />
        </div>
        <h4 className="text-sm font-bold text-slate-900 leading-snug">{followUp.title}</h4>
        {followUp.notes && <p className="text-xs text-slate-600 font-normal line-clamp-2">{followUp.notes}</p>}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>Due: {followUp.due_date}</span>
        </div>
      </div>

      {onStatusToggle && (
        <button
          onClick={() => onStatusToggle(followUp.id, followUp.status)}
          className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200 transition-colors"
        >
          {followUp.status === 'Completed' ? 'Mark Pending' : 'Mark Complete'}
        </button>
      )}
    </div>
  );
};
