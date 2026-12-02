'use client';

import React from 'react';
import { FollowUpStats } from '../types';
import { DashboardCard } from '@/components/admin/DashboardCard';
import { CalendarDays, Clock, AlertTriangle, CheckCircle2, PhoneOff, CalendarCheck } from 'lucide-react';

export interface FollowUpStatsHeaderProps {
  stats: FollowUpStats | null;
  isLoading?: boolean;
}

export const FollowUpStatsHeader: React.FC<FollowUpStatsHeaderProps> = ({
  stats,
  isLoading = false,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      <DashboardCard
        title="Due Today"
        value={isLoading ? '--' : stats?.today ?? 0}
        change="Action Required"
        changeType="positive"
        icon={CalendarDays}
        description="Follow-ups scheduled for today"
      />
      <DashboardCard
        title="Overdue"
        value={isLoading ? '--' : stats?.overdue ?? 0}
        change="Urgent"
        changeType="negative"
        icon={AlertTriangle}
        description="Requires immediate call"
      />
      <DashboardCard
        title="Upcoming"
        value={isLoading ? '--' : stats?.upcoming ?? 0}
        change="Scheduled"
        changeType="positive"
        icon={Clock}
        description="Scheduled for future dates"
      />
      <DashboardCard
        title="Completed"
        value={isLoading ? '--' : stats?.completed ?? 0}
        change="Done"
        changeType="positive"
        icon={CheckCircle2}
        description="Successfully closed follow-ups"
      />
    </div>
  );
};
