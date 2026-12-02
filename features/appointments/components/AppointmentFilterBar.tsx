'use client';

import React from 'react';
import { SearchBar } from '@/components/admin/SearchBar';
import { AppointmentFilter, AppointmentSort, DatePresetOption, AppointmentStatusOption } from '../types';
import { Filter, Calendar, ArrowUpDown } from 'lucide-react';

export interface AppointmentFilterBarProps {
  filter: AppointmentFilter;
  onFilterChange: (newFilter: AppointmentFilter) => void;
  sort: AppointmentSort;
  onSortChange: (newSort: AppointmentSort) => void;
}

export const AppointmentFilterBar: React.FC<AppointmentFilterBarProps> = ({
  filter,
  onFilterChange,
  sort,
  onSortChange,
}) => {
  const datePresets: { label: string; value: DatePresetOption }[] = [
    { label: 'All Dates', value: 'all' },
    { label: 'Today', value: 'today' },
    { label: 'Tomorrow', value: 'tomorrow' },
    { label: 'This Week', value: 'week' },
    { label: 'This Month', value: 'month' },
  ];

  const statusOptions: AppointmentStatusOption[] = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled', 'Rejected'];
  const treatments = ['All', 'Porcelain Veneers', 'Dental Implants', 'Invisalign', 'Full Mouth Rehab', 'Root Canal', 'Teeth Whitening'];
  const doctors = ['All', 'Dr. Sarah Mitchell', 'Dr. Alex Vance', 'First Available Specialist'];

  return (
    <div className="bg-white rounded-xl p-3 sm:p-4 border border-slate-200/80 shadow-sm space-y-3 select-none">
      {/* Top Row: Search & Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <SearchBar
          value={filter.search || ''}
          onChange={(search) => onFilterChange({ ...filter, search })}
          placeholder="Search by patient name, email, phone, treatment..."
        />

        <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-2 shrink-0">
          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Sort:</span>
          </div>
          <select
            value={`${sort.field}_${sort.order}`}
            onChange={(e) => {
              const [field, order] = e.target.value.split('_') as [AppointmentSort['field'], AppointmentSort['order']];
              onSortChange({ field, order });
            }}
            className="flex-1 sm:flex-none min-h-[40px] sm:min-h-0 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          >
            <option value="appointment_date_desc">Date (Newest First)</option>
            <option value="appointment_date_asc">Date (Oldest First)</option>
            <option value="patient_name_asc">Patient Name (A-Z)</option>
            <option value="patient_name_desc">Patient Name (Z-A)</option>
            <option value="status_asc">Status</option>
          </select>
        </div>
      </div>

      {/* Bottom Row: Date Presets & Filter Dropdowns */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs font-medium">
        {/* Date Presets */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 touch-pan-x">
          <div className="flex items-center gap-1 text-slate-400 mr-1 shrink-0">
            <Calendar className="w-3.5 h-3.5" />
            <span className="font-semibold text-slate-600">Preset:</span>
          </div>
          {datePresets.map((preset) => (
            <button
              key={preset.value}
              onClick={() => onFilterChange({ ...filter, datePreset: preset.value })}
              className={`px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-lg text-xs font-semibold whitespace-nowrap min-h-[38px] sm:min-h-0 transition-all ${
                (filter.datePreset || 'all') === preset.value
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Status, Treatment, Doctor Selectors */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 flex-1 sm:flex-none">
            <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-500 text-[11px] font-semibold shrink-0">Status:</span>
            <select
              value={filter.status || 'All'}
              onChange={(e) => onFilterChange({ ...filter, status: e.target.value as AppointmentStatusOption })}
              className="w-full sm:w-auto min-h-[38px] sm:min-h-0 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-lg px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-sky-500"
            >
              {statusOptions.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 flex-1 sm:flex-none">
            <span className="text-slate-500 text-[11px] font-semibold shrink-0">Treatment:</span>
            <select
              value={filter.treatment || 'All'}
              onChange={(e) => onFilterChange({ ...filter, treatment: e.target.value })}
              className="w-full sm:w-auto min-h-[38px] sm:min-h-0 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-lg px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-sky-500 truncate"
            >
              {treatments.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 flex-1 sm:flex-none">
            <span className="text-slate-500 text-[11px] font-semibold shrink-0">Doctor:</span>
            <select
              value={filter.doctor || 'All'}
              onChange={(e) => onFilterChange({ ...filter, doctor: e.target.value })}
              className="w-full sm:w-auto min-h-[38px] sm:min-h-0 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-lg px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-sky-500 truncate"
            >
              {doctors.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
