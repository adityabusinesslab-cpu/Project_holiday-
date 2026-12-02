'use client';

import React from 'react';
import { SettingsTabKey, SaveStatus } from '../types';
import { SearchBar } from '@/components/admin/SearchBar';
import {
  Building2,
  Stethoscope,
  CalendarDays,
  Clock,
  Calendar,
  Palette,
  Bell,
  ShieldCheck,
  User,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';

export interface SettingsNavTabsProps {
  activeTab: SettingsTabKey;
  onTabChange: (tab: SettingsTabKey) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  saveStatus: SaveStatus;
}

export const SettingsNavTabs: React.FC<SettingsNavTabsProps> = ({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  saveStatus,
}) => {
  const tabs: { key: SettingsTabKey; label: string; icon: React.ElementType }[] = [
    { key: 'general', label: 'General Profile', icon: Building2 },
    { key: 'doctor', label: 'Doctor Profile', icon: Stethoscope },
    { key: 'appointment', label: 'Appointment Rules', icon: CalendarDays },
    { key: 'hours', label: 'Business Hours', icon: Clock },
    { key: 'holidays', label: 'Holiday Manager', icon: Calendar },
    { key: 'branding', label: 'Branding & Theme', icon: Palette },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'security', label: 'Security & Password', icon: ShieldCheck },
    { key: 'account', label: 'Admin Account', icon: User },
  ];

  return (
    <div className="bg-white rounded-xl p-3 sm:p-4 border border-slate-200/80 shadow-sm space-y-4 select-none">
      {/* Top Row: Search & Autosave Status Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search any setting (e.g. phone, hours, doctor, password)..."
        />

        {/* Status Indicator */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0 text-xs font-semibold">
          {saveStatus === 'saving' && (
            <span className="px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1.5 animate-pulse">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-600" />
              <span>Saving...</span>
            </span>
          )}
          {saveStatus === 'saved' && (
            <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Saved to Supabase</span>
            </span>
          )}
          {saveStatus === 'error' && (
            <span className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
              <span>Save Failed</span>
            </span>
          )}
        </div>
      </div>

      {/* Tabs Navigation Grid */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-t border-slate-100 pt-3 touch-pan-x">
        {tabs.map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`px-3.5 py-2.5 sm:py-2 rounded-xl text-xs font-semibold whitespace-nowrap min-h-[40px] sm:min-h-0 flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
