'use client';

import React from 'react';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { FollowUpWithPatient, PaginationState } from '../types';
import {
  Phone,
  MessageCircle,
  Eye,
  CalendarDays,
  Trash2,
  Check,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';

export interface FollowUpTableProps {
  followUps: FollowUpWithPatient[];
  selectedIds?: string[];
  onToggleSelectAll?: () => void;
  onToggleSelectOne?: (id: string) => void;
  onStatusChange?: (id: string, newStatus: FollowUpWithPatient['status']) => void;
  onCall?: (f: FollowUpWithPatient) => void;
  onWhatsApp?: (f: FollowUpWithPatient) => void;
  onViewDetails?: (f: FollowUpWithPatient) => void;
  onReschedule?: (f: FollowUpWithPatient) => void;
  onDelete?: (id: string) => void;
  pagination?: PaginationState;
  onPageChange?: (newPage: number) => void;
}

export const FollowUpTable: React.FC<FollowUpTableProps> = ({
  followUps,
  selectedIds = [],
  onToggleSelectAll,
  onToggleSelectOne,
  onStatusChange,
  onCall,
  onWhatsApp,
  onViewDetails,
  onReschedule,
  onDelete,
  pagination,
  onPageChange,
}) => {
  const isAllSelected = followUps.length > 0 && selectedIds.length === followUps.length;
  const todayStr = new Date().toISOString().split('T')[0];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Urgent':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">Urgent</span>;
      case 'High':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">High</span>;
      case 'Medium':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-100 text-sky-800 border border-sky-200">Medium</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">Low</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between select-none">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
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
              <th className="py-3.5 px-4">Follow-up Title</th>
              <th className="py-3.5 px-4">Treatment</th>
              <th className="py-3.5 px-4">Due Date</th>
              <th className="py-3.5 px-4">Priority</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
            {followUps.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-slate-400 font-medium">
                  No follow-ups found. Adjust search or filters.
                </td>
              </tr>
            ) : (
              followUps.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                const isOverdue = item.due_date < todayStr && item.status !== 'Completed' && item.status !== 'Cancelled';
                const isToday = item.due_date === todayStr && item.status !== 'Completed' && item.status !== 'Cancelled';

                return (
                  <tr
                    key={item.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      isSelected ? 'bg-sky-50/40' : isOverdue ? 'bg-rose-50/30' : isToday ? 'bg-amber-50/30' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      {onToggleSelectOne && (
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleSelectOne(item.id)}
                          className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
                        />
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-sky-100 border border-sky-200 text-sky-700 font-bold flex items-center justify-center text-xs shrink-0">
                          {(item.patient_name || 'P').charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 leading-snug">{item.patient_name}</p>
                          <p className="text-[11px] text-slate-400 font-normal">{item.patient_phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-900">{item.title}</span>
                    </td>
                    <td className="py-3.5 px-4 text-sky-700 font-semibold">
                      {item.treatment}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1 font-semibold">
                        {isOverdue && <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />}
                        <span className={isOverdue ? 'text-rose-700 font-bold' : isToday ? 'text-amber-800 font-bold' : 'text-slate-700'}>
                          {item.due_date}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      {getPriorityBadge(item.priority)}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge
                        status={
                          isOverdue
                            ? 'Overdue'
                            : isToday
                            ? 'Pending'
                            : item.status
                        }
                      />
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onCall?.(item)}
                          className="p-1.5 rounded-lg text-white bg-sky-600 hover:bg-sky-700 shadow-xs transition-colors"
                          title="Call Patient"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onWhatsApp?.(item)}
                          className="p-1.5 rounded-lg text-white bg-emerald-600 hover:bg-emerald-700 shadow-xs transition-colors"
                          title="WhatsApp Patient"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onViewDetails?.(item)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-sky-600 hover:bg-slate-100 transition-colors ml-1"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onReschedule?.(item)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
                          title="Reschedule Date"
                        >
                          <CalendarDays className="w-4 h-4" />
                        </button>
                        {onDelete && (
                          <button
                            onClick={() => onDelete(item.id)}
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
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 font-medium">
          <div>
            Showing <span className="font-bold text-slate-900">{followUps.length}</span> of{' '}
            <span className="font-bold text-slate-900">{pagination.totalCount}</span> total follow-ups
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
