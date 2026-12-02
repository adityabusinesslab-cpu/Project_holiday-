'use client';

import React from 'react';
import { Appointment } from '../types';
import { Clock, CheckCircle, Calendar, MessageSquare, AlertCircle } from 'lucide-react';

export interface AppointmentTimelineProps {
  appointment: Appointment;
}

export const AppointmentTimeline: React.FC<AppointmentTimelineProps> = ({ appointment }) => {
  const events = [
    {
      id: '1',
      title: 'Appointment Booked',
      description: `Booked by ${appointment.patient_name} for ${appointment.treatment}`,
      timestamp: new Date(appointment.created_at).toLocaleString(),
      status: 'Pending',
    },
  ];

  if (appointment.status !== 'Pending') {
    events.push({
      id: '2',
      title: `Status Updated to ${appointment.status}`,
      description: `Appointment marked as ${appointment.status}`,
      timestamp: new Date(appointment.updated_at).toLocaleString(),
      status: appointment.status,
    });
  }

  if (appointment.additional_notes) {
    events.push({
      id: '3',
      title: 'Clinical Notes Logged',
      description: appointment.additional_notes,
      timestamp: new Date(appointment.updated_at).toLocaleString(),
      status: 'Notes',
    });
  }

  return (
    <div className="space-y-3 select-none">
      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Audit & Activity Timeline</h4>
      <div className="relative pl-6 border-l border-slate-200 space-y-4 my-2">
        {events.map((evt) => (
          <div key={evt.id} className="relative group">
            <div className="absolute -left-[31px] top-0.5 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
              {evt.status === 'Completed' || evt.status === 'Confirmed' ? (
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              ) : evt.status === 'Notes' ? (
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
              ) : (
                <Clock className="w-3.5 h-3.5 text-sky-600" />
              )}
            </div>

            <div className="space-y-0.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{evt.title}</span>
                <span className="text-[10px] text-slate-400 font-medium">{evt.timestamp}</span>
              </div>
              <p className="text-slate-600 font-medium line-clamp-2">{evt.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
