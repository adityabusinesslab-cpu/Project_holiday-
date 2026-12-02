'use client';

import React from 'react';
import { StatusBadge } from './StatusBadge';
import { Mail, Phone, Calendar, User } from 'lucide-react';
import { Patient } from '@/features/patients/types';

export interface PatientCardProps {
  patient: Patient;
  onSelect?: (patient: Patient) => void;
}

export const PatientCard: React.FC<PatientCardProps> = ({ patient, onSelect }) => {
  return (
    <div
      onClick={() => onSelect?.(patient)}
      className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sky-50 border border-sky-100 text-sky-700 font-bold flex items-center justify-center text-sm">
            {patient.full_name.charAt(0)}
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 leading-snug">{patient.full_name}</h3>
            <p className="text-xs text-slate-500 font-medium">{patient.patient_code || 'ID: Unassigned'}</p>
          </div>
        </div>
        <StatusBadge status={patient.status} />
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <Phone className="w-3.5 h-3.5 text-slate-400" />
          <span className="truncate">{patient.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-3.5 h-3.5 text-slate-400" />
          <span className="truncate">{patient.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <User className="w-3.5 h-3.5 text-slate-400" />
          <span>{patient.age ? `${patient.age} yrs` : 'Age N/A'} • {patient.gender || 'N/A'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>Added {new Date(patient.created_at).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};
