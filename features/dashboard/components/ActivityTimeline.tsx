'use client';

import React from 'react';
import { ActivityItem } from '../types';
import { EmptyState } from '@/components/admin/EmptyState';
import { Activity, Calendar, Clock, UserPlus, CheckCircle, MessageSquare } from 'lucide-react';

export interface ActivityTimelineProps {
  activities: ActivityItem[];
  isLoading?: boolean;
}

export const ActivityTimeline: React.FC<ActivityTimelineProps> = ({
  activities,
  isLoading = false,
}) => {
  const getIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'appointment_booked':
      case 'appointment_status':
        return <Calendar className="w-3.5 h-3.5 text-sky-600" />;
      case 'patient_created':
        return <UserPlus className="w-3.5 h-3.5 text-blue-600" />;
      case 'followup_created':
      case 'followup_completed':
        return <Clock className="w-3.5 h-3.5 text-amber-600" />;
      case 'message_received':
        return <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Realtime Activity Feed</h3>
            <p className="text-[11px] text-slate-500 font-medium">Live updates across all devices</p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 animate-pulse">
          Live Stream
        </span>
      </div>

      {activities.length === 0 ? (
        <EmptyState
          title="No Recent Activity"
          description="Activity logs will appear automatically as events occur."
          icon={Activity}
        />
      ) : (
        <div className="relative pl-6 border-l border-slate-200 space-y-4 my-2">
          {activities.map((act) => (
            <div key={act.id} className="relative group">
              {/* Node Bullet Icon */}
              <div className="absolute -left-[31px] top-0.5 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-2xs group-hover:border-sky-500 transition-colors">
                {getIcon(act.type)}
              </div>

              <div className="space-y-0.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{act.title}</span>
                  <span className="text-[10px] text-slate-400 font-medium">{act.timestamp}</span>
                </div>
                <p className="text-slate-600 font-medium">{act.description}</p>
                {act.actor && <p className="text-[10px] text-slate-400">By: {act.actor}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
