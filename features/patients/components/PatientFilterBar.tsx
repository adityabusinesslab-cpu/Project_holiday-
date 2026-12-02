'use client';

import React from 'react';
import { SearchBar } from '@/components/admin/SearchBar';
import { FormSelect } from '@/components/admin/form/Select';
import { UserPlus, Download } from 'lucide-react';

export interface PatientFilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onStatusFilterChange: (val: string) => void;
  onAddPatient: () => void;
  onExportCSV: () => void;
}

export const PatientFilterBar: React.FC<PatientFilterBarProps> = ({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onAddPatient,
  onExportCSV,
}) => {
  return (
    <div className="bg-white rounded-xl p-3 sm:p-4 border border-slate-200/80 shadow-sm space-y-3 sm:space-y-0 sm:flex sm:items-center sm:justify-between gap-4 select-none">
      <div className="flex-1 w-full max-w-md">
        <SearchBar
          value={search}
          onChange={onSearchChange}
          placeholder="Search patients by name, email, phone, or condition..."
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
        <div className="w-full sm:w-36">
          <FormSelect
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            options={[
              { label: 'All Status', value: 'All' },
              { label: 'Active', value: 'Active' },
              { label: 'Inactive', value: 'Inactive' },
            ]}
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={onExportCSV}
            className="flex-1 sm:flex-none px-3.5 py-2.5 sm:py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-0 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={onAddPatient}
            className="flex-1 sm:flex-none px-4 py-2.5 sm:py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-0 transition-all"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>+ Register Patient</span>
          </button>
        </div>
      </div>
    </div>
  );
};
