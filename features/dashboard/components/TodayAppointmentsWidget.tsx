'use client';

import React from 'react';
import Link from 'next/link';
import { Appointment } from '../types';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { EmptyState } from '@/components/admin/EmptyState';
import { CardSkeleton } from '@/components/admin/LoadingState';
import { AppointmentService } from '@/features/appointments/services/appointment.service';
import { Calendar, Clock, ArrowRight, Phone } from 'lucide-react';

export interface TodayAppointmentsWidgetProps {
  appointments: Appointment[];
  isLoading?: boolean;
  onRefresh?: () => void;
}

export const TodayAppointmentsWidget: React.FC<TodayAppointmentsWidgetProps> = ({
  appointments,
  isLoading = false,
  onRefresh,
}) => {
  const handleStatusChange = async (id: string, newStatus: Appointment['status']) => {
    await AppointmentService.updateStatus(id, newStatus);
    if (onRefresh) onRefresh();
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200/80 p-5 space-y-4 shadow-sm">
        <div className="h-4 w-40 bg-slate-100 animate-pulse rounded" />
        <div className="space-y-3">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-sky-50 text-sky-600">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Today's Appointments</h3>
            <p className="text-[11px] text-slate-500 font-medium">
              {appointments.length} appointment{appointments.length === 1 ? '' : 's'} scheduled
            </p>
          </div>
        </div>
        <Link
          href="/admin/appointments"
          className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 hover:underline"
        >
          <span>View All</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Appointment List / Table */}
      {appointments.length === 0 ? (
        <EmptyState
          title="No Appointments Scheduled"
          description="There are no appointments matching your active date filter."
          icon={Calendar}
        />
      ) : (
        <div className="space-y-3">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{apt.patient_name}</span>
                  <StatusBadge status={apt.status} />
                </div>
                <div className="flex items-center gap-3 text-slate-600 font-medium">
                  <span className="text-sky-700 font-semibold">{apt.treatment}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>{apt.phone}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500">Doctor: {apt.preferred_doctor || 'First Available'}</p>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <div className="flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 shadow-2xs">
                  <Clock className="w-3.5 h-3.5 text-sky-600" />
                  <span>{apt.appointment_time}</span>
                </div>

                <select
                  value={apt.status}
                  onChange={(e) => handleStatusChange(apt.id, e.target.value as Appointment['status'])}
                  className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:ring-1 focus:ring-sky-500 focus:outline-none shadow-2xs"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
