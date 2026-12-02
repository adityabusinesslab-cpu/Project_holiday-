'use client';

import React from 'react';
import { AppointmentStatus, PatientStatus, FollowUpStatus } from '@/types/database.types';

export type StatusType = AppointmentStatus | PatientStatus | FollowUpStatus | string;

export interface StatusBadgeProps {
  status: StatusType;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getBadgeStyle = (s: StatusType) => {
    switch (s) {
      case 'Confirmed':
      case 'Active':
      case 'Completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Pending':
      case 'In Progress':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Cancelled':
      case 'Rejected':
      case 'Archived':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Inactive':
        return 'bg-slate-100 text-slate-600 border-slate-200';
      default:
        return 'bg-sky-50 text-sky-700 border-sky-200';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${getBadgeStyle(status)}`}>
      {status}
    </span>
  );
};
