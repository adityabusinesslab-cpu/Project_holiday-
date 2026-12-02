'use client';

import React, { useEffect, useState } from 'react';
import { ActivityLogItem } from '../types/notification.types';
import { supabaseClient } from '@/lib/supabase/client';
import { useRealtimeSubscription } from '../hooks/useRealtime';
import { Clock, Calendar, CheckCircle, Phone, User, Settings, ShieldCheck } from 'lucide-react';

export const ActivityTimelineWidget: React.FC = () => {
  const [activities, setActivities] = useState<ActivityLogItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchActivities = async () => {
    setIsLoading(true);
    try {
      const [apptsRes, followUpsRes, patientsRes] = await Promise.all([
        supabaseClient.from('appointments').select('*').order('updated_at', { ascending: false }).limit(5),
        supabaseClient.from('follow_ups').select('*, patient:patients(*)').order('updated_at', { ascending: false }).limit(5),
        supabaseClient.from('patients').select('*').order('created_at', { ascending: false }).limit(3),
      ]);

      const items: ActivityLogItem[] = [];

      if (apptsRes.data) {
        apptsRes.data.forEach((a) => {
          items.push({
            id: `act_apt_${a.id}`,
            action: `Appointment ${a.status}`,
            description: `${a.patient_name} booked for ${a.treatment} on ${a.appointment_date}`,
            actor: a.preferred_doctor || 'Clinic Concierge',
            timestamp: new Date(a.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            category: 'appointment',
          });
        });
      }

      if (followUpsRes.data) {
        followUpsRes.data.forEach((f) => {
          items.push({
            id: `act_fup_${f.id}`,
            action: `Follow-up ${f.status}`,
            description: `Title: "${f.title}" (${f.priority} Priority)`,
            actor: 'Doctor Checkup Team',
            timestamp: new Date(f.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            category: 'followup',
          });
        });
      }

      if (patientsRes.data) {
        patientsRes.data.forEach((p) => {
          items.push({
            id: `act_pat_${p.id}`,
            action: 'Patient Registered',
            description: `${p.full_name} profile added to clinical directory`,
            actor: 'Receptionist Desk',
            timestamp: new Date(p.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            category: 'patient',
          });
        });
      }

      items.sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));
      setActivities(items.slice(0, 8));
    } catch (err) {
      console.error('Error fetching activity timeline:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  useRealtimeSubscription('appointments', () => fetchActivities());
  useRealtimeSubscription('follow_ups', () => fetchActivities());
  useRealtimeSubscription('patients', () => fetchActivities());

  const getIcon = (category: ActivityLogItem['category']) => {
    switch (category) {
      case 'appointment':
        return <Calendar className="w-3.5 h-3.5 text-sky-600" />;
      case 'followup':
        return <Phone className="w-3.5 h-3.5 text-amber-600" />;
      case 'patient':
        return <User className="w-3.5 h-3.5 text-emerald-600" />;
      default:
        return <Clock className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-sm space-y-4 select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-600" />
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Live System Activity Audit</h3>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          Realtime Stream
        </span>
      </div>

      <div className="relative pl-6 border-l border-slate-200 space-y-4 my-2 text-xs">
        {activities.map((act) => (
          <div key={act.id} className="relative group">
            <div className="absolute -left-[31px] top-0.5 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-2xs">
              {getIcon(act.category)}
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{act.action}</span>
                <span className="text-[10px] text-slate-400 font-medium">{act.timestamp}</span>
              </div>
              <p className="text-slate-600 font-medium line-clamp-2">{act.description}</p>
              <p className="text-[10px] text-slate-400 font-medium">By {act.actor}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
