'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FollowUpsCategorized, FollowUpWithPatient } from '../types';
import { StatusBadge } from '@/components/admin/StatusBadge';
import { EmptyState } from '@/components/admin/EmptyState';
import { FollowUpService } from '@/features/followups/services/followup.service';
import { Clock, Phone, MessageSquare, CheckCircle, ArrowRight, AlertTriangle } from 'lucide-react';

export interface FollowUpOverviewProps {
  followUps: FollowUpsCategorized;
  isLoading?: boolean;
  onRefresh?: () => void;
}

export const FollowUpOverview: React.FC<FollowUpOverviewProps> = ({
  followUps,
  isLoading = false,
  onRefresh,
}) => {
  const [activeTab, setActiveTab] = useState<'today' | 'overdue' | 'upcoming'>('today');

  const handleMarkCompleted = async (id: string) => {
    await FollowUpService.updateStatus(id, 'Completed');
    if (onRefresh) onRefresh();
  };

  const getActiveList = (): FollowUpWithPatient[] => {
    switch (activeTab) {
      case 'today':
        return followUps.today;
      case 'overdue':
        return followUps.overdue;
      case 'upcoming':
        return followUps.upcoming;
    }
  };

  const activeList = getActiveList();

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm p-5 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Follow-up Reminders</h3>
            <p className="text-[11px] text-slate-500 font-medium">Post-treatment patient checkups</p>
          </div>
        </div>

        {/* Tab Pills */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs font-semibold">
          <button
            onClick={() => setActiveTab('today')}
            className={`px-3 py-1 rounded-md transition-all ${
              activeTab === 'today' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Today ({followUps.today.length})
          </button>
          <button
            onClick={() => setActiveTab('overdue')}
            className={`px-3 py-1 rounded-md transition-all ${
              activeTab === 'overdue' ? 'bg-white text-rose-600 shadow-xs' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Overdue ({followUps.overdue.length})
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-3 py-1 rounded-md transition-all ${
              activeTab === 'upcoming' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Upcoming ({followUps.upcoming.length})
          </button>
        </div>
      </div>

      {/* Content List */}
      {activeList.length === 0 ? (
        <EmptyState
          title={`No ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Follow-ups`}
          description="All patient checkups in this view are up to date."
          icon={Clock}
        />
      ) : (
        <div className="space-y-3">
          {activeList.map((fu) => {
            const patientPhone = fu.patient?.phone || 'N/A';
            const cleanPhone = patientPhone.replace(/[^0-9]/g, '');

            return (
              <div
                key={fu.id}
                className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">
                      {fu.patient?.full_name || 'Patient'}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        fu.priority === 'Urgent'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : fu.priority === 'High'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {fu.priority} Priority
                    </span>
                    <StatusBadge status={fu.status} />
                  </div>
                  <p className="text-slate-800 font-medium">{fu.title}</p>
                  {fu.notes && <p className="text-slate-500 text-[11px] line-clamp-1">{fu.notes}</p>}
                  <p className="text-[11px] text-slate-400">Due Date: {fu.due_date}</p>
                </div>

                {/* Direct Action Triggers */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {cleanPhone && (
                    <>
                      <a
                        href={`tel:${cleanPhone}`}
                        className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors flex items-center gap-1 font-semibold text-[11px]"
                        title="Call Patient"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Call</span>
                      </a>
                      <a
                        href={`https://wa.me/${cleanPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 transition-colors flex items-center gap-1 font-semibold text-[11px]"
                        title="WhatsApp Patient"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">WhatsApp</span>
                      </a>
                    </>
                  )}

                  <button
                    onClick={() => handleMarkCompleted(fu.id)}
                    className="p-2 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 transition-colors flex items-center gap-1 font-semibold text-[11px]"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Complete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
