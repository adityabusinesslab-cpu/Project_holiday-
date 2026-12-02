'use client';

import React from 'react';
import Link from 'next/link';
import { Patient } from '../types';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { EmptyState } from '@/components/admin/EmptyState';
import { Users, Phone, ArrowRight } from 'lucide-react';

export interface RecentPatientsWidgetProps {
  patients: Patient[];
  isLoading?: boolean;
}

export const RecentPatientsWidget: React.FC<RecentPatientsWidgetProps> = ({
  patients,
  isLoading = false,
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Recent Patients</h3>
            <p className="text-[11px] text-slate-500 font-medium">Newly registered clinic files</p>
          </div>
        </div>
        <Link
          href="/admin/patients"
          className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 hover:underline"
        >
          <span>Directory</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {patients.length === 0 ? (
        <EmptyState
          title="No Recent Patients"
          description="Registered patients will appear here automatically."
          icon={Users}
        />
      ) : (
        <div className="space-y-3">
          {patients.map((patient) => (
            <div
              key={patient.id}
              className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-all flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-sky-100 border border-sky-200 text-sky-700 font-bold flex items-center justify-center text-xs">
                  {patient.full_name.charAt(0)}
                </div>
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-900 leading-snug">{patient.full_name}</span>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-slate-400" />
                      {patient.phone}
                    </span>
                    <span>•</span>
                    <span>{patient.patient_code || 'Code: N/A'}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <StatusBadge status={patient.status} />
                <Link
                  href="/admin/patients"
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-2xs transition-colors"
                >
                  Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
