'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { NotificationBell } from './NotificationBell';
import { SyncedIndicator } from './SyncedIndicator';
import { supabaseClient } from '@/lib/supabase/client';
import { User, LogOut, ChevronDown, Stethoscope, Menu } from 'lucide-react';

export interface HeaderProps {
  doctorName?: string;
  onMobileMenuToggle?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  doctorName: initialDoctorName,
  onMobileMenuToggle,
}) => {
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [doctorName, setDoctorName] = useState<string>(initialDoctorName || 'Dr. Abhinav');
  const [adminEmail, setAdminEmail] = useState<string>('shrivastavaabhinav046@gmail.com');

  useEffect(() => {
    async function fetchAdminProfile() {
      try {
        const { data: { user } } = await supabaseClient.auth.getUser();
        if (user) {
          if (user.email) setAdminEmail(user.email);
          
          const { data: profile } = await supabaseClient
            .from('profiles')
            .select('full_name')
            .eq('id', user.id)
            .single();

          if (profile?.full_name) {
            setDoctorName(profile.full_name);
          } else if (user.user_metadata?.full_name) {
            setDoctorName(user.user_metadata.full_name);
          }
        }
      } catch {
        // Fallback default remains Dr. Abhinav
      }
    }
    fetchAdminProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await supabaseClient.auth.signOut();
    } catch {
      // Ignore error during logout fallback
    }
    router.push('/admin/login');
  };

  return (
    <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 md:px-6 flex items-center justify-between sticky top-0 z-20 select-none">
      {/* Left: Mobile Menu Toggle & Brand / Sync Indicator */}
      <div className="flex items-center gap-3">
        {onMobileMenuToggle && (
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle mobile menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-xs">
            <Stethoscope className="w-4 h-4" />
          </div>
          <span className="font-semibold text-slate-800 text-sm hidden sm:inline">Élite Dental Atelier</span>
        </div>

        <SyncedIndicator />
      </div>

      {/* Right: Notifications, Profile, Logout */}
      <div className="flex items-center gap-3">
        <NotificationBell />

        <div className="h-4 w-px bg-slate-200 mx-1" />

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-sky-50 border border-sky-100 text-sky-700 font-bold flex items-center justify-center text-xs shadow-xs">
              {doctorName.charAt(0)}
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-semibold text-slate-900 leading-tight">{doctorName}</p>
              <p className="text-[10px] text-slate-500 font-medium">Administrator</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-slate-200/80 py-1 z-50 animate-in fade-in duration-150">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-semibold text-slate-900">{doctorName}</p>
                <p className="text-[11px] text-slate-500">{adminEmail}</p>
              </div>
              <button
                onClick={() => {
                  setProfileOpen(false);
                  router.push('/admin/settings');
                }}
                className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-medium"
              >
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>Profile Settings</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-medium"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-500" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
