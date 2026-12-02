'use client';

import React from 'react';
import { DateFilterOption, StatusFilterOption } from '../types';
import { Calendar, Filter } from 'lucide-react';

export interface FilterBarProps {
  dateFilter: DateFilterOption;
  onDateFilterChange: (val: DateFilterOption) => void;
  statusFilter: StatusFilterOption;
  onStatusFilterChange: (val: StatusFilterOption) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  dateFilter,
  onDateFilterChange,
  statusFilter,
  onStatusFilterChange,
}) => {
  const dateOptions: { label: string; value: DateFilterOption }[] = [
    { label: "Today's Schedule", value: 'today' },
    { label: 'Tomorrow', value: 'tomorrow' },
    { label: 'This Week', value: 'week' },
    { label: 'All Dates', value: 'all' },
  ];

  const statusOptions: { label: string; value: StatusFilterOption }[] = [
    { label: 'All Statuses', value: 'all' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Confirmed', value: 'Confirmed' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Cancelled', value: 'Cancelled' },
  ];

  return (
    <div className="bg-white rounded-xl p-3 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-medium">
      {/* Date Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
        <div className="flex items-center gap-1 text-slate-400 mr-1 shrink-0">
          <Calendar className="w-3.5 h-3.5" />
          <span className="font-semibold text-slate-600">Period:</span>
        </div>
        {dateOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onDateFilterChange(opt.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              dateFilter === opt.value
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Status Dropdown / Filter Pills */}
      <div className="flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-slate-100 pt-2 sm:pt-0 sm:pl-3">
        <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as StatusFilterOption)}
          className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-sky-500"
        >
          {statusOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
