'use client';

import React from 'react';
import { FollowUpWithPatient } from '../types';
import { Clock, CheckCircle, Phone, Calendar, MessageSquare } from 'lucide-react';

export interface FollowUpTimelineProps {
  followUp: FollowUpWithPatient;
}

export const FollowUpTimeline: React.FC<FollowUpTimelineProps> = ({ followUp }) => {
  const events = [
    {
      id: '1',
      title: 'Follow-up Reminder Created',
      description: `Title: "${followUp.title}" (Priority: ${followUp.priority})`,
      timestamp: new Date(followUp.created_at).toLocaleString(),
      icon: Clock,
      color: 'text-sky-600',
    },
    {
      id: '2',
      title: 'Reminder Target Due Date',
      description: `Scheduled for ${followUp.due_date}`,
      timestamp: followUp.due_date,
      icon: Calendar,
      color: 'text-indigo-600',
    },
  ];

  if (followUp.notes) {
    events.push({
      id: '3',
      title: 'Call Notes & Doctor Log',
      description: followUp.notes,
      timestamp: new Date(followUp.updated_at).toLocaleString(),
      icon: Phone,
      color: 'text-amber-600',
    });
  }

  if (followUp.status === 'Completed') {
    events.push({
      id: '4',
      title: 'Follow-up Closed & Completed',
      description: 'Patient checkup successfully completed and recorded.',
      timestamp: new Date(followUp.updated_at).toLocaleString(),
      icon: CheckCircle,
      color: 'text-emerald-600',
    });
  }

  return (
    <div className="space-y-3 select-none">
      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Follow-up History & Timeline</h4>
      <div className="relative pl-6 border-l border-slate-200 space-y-4 my-2">
        {events.map((evt) => {
          const IconComp = evt.icon;
          return (
            <div key={evt.id} className="relative group">
              <div className="absolute -left-[31px] top-0.5 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
                <IconComp className={`w-3.5 h-3.5 ${evt.color}`} />
              </div>

              <div className="space-y-0.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">{evt.title}</span>
                  <span className="text-[10px] text-slate-400 font-medium">{evt.timestamp}</span>
                </div>
                <p className="text-slate-600 font-medium line-clamp-3 whitespace-pre-line">{evt.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
