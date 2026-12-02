'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AppointmentStats } from '../types';
import { DashboardCard } from '@/components/admin/DashboardCard';
import { CalendarDays, Clock, CheckCircle2, AlertCircle, XCircle, CalendarCheck, Users } from 'lucide-react';

export interface AppointmentStatsHeaderProps {
  stats: AppointmentStats | null;
  isLoading?: boolean;
}

export const AppointmentStatsHeader: React.FC<AppointmentStatsHeaderProps> = ({
  stats,
  isLoading = false,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      <DashboardCard
        title="Today's Appointments"
        value={isLoading ? '--' : stats?.today ?? 0}
        change="Scheduled"
        changeType="positive"
        icon={CalendarDays}
        description="Appointments for today"
      />
      <DashboardCard
        title="Pending Review"
        value={isLoading ? '--' : stats?.pending ?? 0}
        change="Action Required"
        changeType="neutral"
        icon={Clock}
        description="Awaiting confirmation"
      />
      <DashboardCard
        title="Confirmed"
        value={isLoading ? '--' : stats?.confirmed ?? 0}
        change="Ready"
        changeType="positive"
        icon={CheckCircle2}
        description="Ready for consultation"
      />
      <DashboardCard
        title="Completed"
        value={isLoading ? '--' : stats?.completed ?? 0}
        change="Done"
        changeType="positive"
        icon={CalendarCheck}
        description="Finished treatments"
      />
    </div>
  );
};
