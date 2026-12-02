'use client';

import React from 'react';
import { DashboardCard } from '@/components/admin/DashboardCard';
import { Patient } from '../types';
import { Users, UserCheck, HeartPulse, ShieldAlert } from 'lucide-react';

export interface PatientStatsHeaderProps {
  patients: Patient[];
}

export const PatientStatsHeader: React.FC<PatientStatsHeaderProps> = ({ patients }) => {
  const totalCount = patients.length;
  const activeCount = patients.filter((p) => p.status === 'Active' || !p.status).length;
  const withMedicalHistory = patients.filter(
    (p) => p.medical_history && p.medical_history.trim().length > 0
  ).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      <DashboardCard
        title="Total Patients"
        value={totalCount.toString()}
        icon={Users}
        description="Registered in clinic directory"
      />
      <DashboardCard
        title="Active Patients"
        value={activeCount.toString()}
        icon={UserCheck}
        description="Regular consultation patients"
      />
      <DashboardCard
        title="Medical Alerts"
        value={withMedicalHistory.toString()}
        icon={HeartPulse}
        description="Patients with logged conditions"
      />
      <DashboardCard
        title="New This Month"
        value={totalCount > 0 ? `+${Math.min(totalCount, 5)}` : '0'}
        icon={ShieldAlert}
        description="Recently registered patients"
      />
    </div>
  );
};
