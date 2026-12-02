'use client';

import React from 'react';
import { StatusBadge } from './StatusBadge';
import { Appointment, PaginationState } from '@/features/appointments/types';
import {
  Calendar,
  Clock,
  MoreVertical,
  Eye,
  Edit,
  CheckCircle2,
  CalendarDays,
  Trash2,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export interface AppointmentTableProps {
  appointments: Appointment[];
  selectedIds?: string[];
  onToggleSelectAll?: () => void;
  onToggleSelectOne?: (id: string) => void;
  onStatusChange?: (id: string, newStatus: Appointment['status']) => void;
  onViewDetails?: (apt: Appointment) => void;
  onEdit?: (apt: Appointment) => void;
  onReschedule?: (apt: Appointment) => void;
  onComplete?: (apt: Appointment) => void;
  onDelete?: (id: string) => void;
  pagination?: PaginationState;
  onPageChange?: (newPage: number) => void;
}

export const AppointmentTable: React.FC<AppointmentTableProps> = ({
  appointments,
  selectedIds = [],
  onToggleSelectAll,
  onToggleSelectOne,
  onStatusChange,
  onViewDetails,
  onEdit,
  onReschedule,
  onComplete,
  onDelete,
  pagination,
  onPageChange,
}) => {
  const isAllSelected =
    appointments.length > 0 && selectedIds.length === appointments.length;

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs select-none">
          <thead className="bg-slate-50 border-b border-slate-200/80 text-slate-500 uppercase tracking-wider font-semibold">
            <tr>
              <th className="py-3.5 px-4 w-10">
                {onToggleSelectAll && (
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={onToggleSelectAll}
                    className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
                  />
                )}
              </th>
              <th className="py-3.5 px-4">Patient Info</th>
              <th className="py-3.5 px-4">Treatment</th>
              <th className="py-3.5 px-4">Schedule</th>
              <th className="py-3.5 px-4">Doctor</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {appointments.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                  No appointments found. Adjust search or filters.
                </td>
              </tr>
            ) : (
              appointments.map((apt) => {
                const isSelected = selectedIds.includes(apt.id);

                return (
                  <tr
                    key={apt.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isSelected ? 'bg-sky-50/40' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      {onToggleSelectOne && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleSelectOne(apt.id)}
                          className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
                        />
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-sky-100 border border-sky-200 text-sky-700 font-bold flex items-center justify-center text-xs shrink-0">
                          {apt.patient_name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 leading-snug">{apt.patient_name}</p>
                          <p className="text-[11px] text-slate-400 font-normal">{apt.phone} • {apt.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-sky-700 font-semibold">{apt.treatment}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 text-slate-600">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{apt.appointment_date}</span>
                        <Clock className="w-3.5 h-3.5 text-slate-400 ml-1 shrink-0" />
                        <span>{apt.appointment_time}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {apt.preferred_doctor || 'First Available'}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={apt.status} />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onViewDetails?.(apt)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-sky-600 hover:bg-slate-100 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onEdit?.(apt)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                          title="Edit Info"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onReschedule?.(apt)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
                          title="Reschedule"
                        >
                          <CalendarDays className="w-4 h-4" />
                        </button>
                        {apt.status !== 'Completed' && (
                          <button
                            onClick={() => onComplete?.(apt)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-slate-100 transition-colors"
                            title="Mark Completed"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            onClick={() => onDelete(apt.id)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {pagination && (
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 font-medium select-none">
          <div>
            Showing <span className="font-bold text-slate-900">{appointments.length}</span> of{' '}
            <span className="font-bold text-slate-900">{pagination.totalCount}</span> total appointments
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={pagination.page <= 1}
              onClick={() => onPageChange?.(pagination.page - 1)}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2">
              Page <span className="font-bold text-slate-900">{pagination.page}</span> of{' '}
              <span className="font-bold text-slate-900">{pagination.totalPages}</span>
            </span>
            <button
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => onPageChange?.(pagination.page + 1)}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
