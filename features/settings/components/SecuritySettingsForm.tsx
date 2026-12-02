'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { passwordChangeSchema, PasswordChangeFormData } from '../validation/settings.schema';
import { SettingsService } from '../services/settings.service';
import { FormInput } from '@/components/admin/form/Input';
import { ShieldCheck, Lock, KeyRound, Loader2, CheckCircle2, AlertCircle, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AuthService } from '@/features/authentication/services/auth.service';

export const SecuritySettingsForm: React.FC = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PasswordChangeFormData>({
    resolver: zodResolver(passwordChangeSchema),
  });

  const onSubmit = async (data: PasswordChangeFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    setSuccessMsg(null);

    const res = await SettingsService.updatePassword(data.newPassword);
    setIsSubmitting(false);

    if (res.success) {
      setSuccessMsg('Password updated successfully!');
      reset();
    } else {
      setServerError(res.error || 'Failed to update password');
    }
  };

  const handleLogoutAll = async () => {
    if (confirm('Are you sure you want to log out of all active admin sessions?')) {
      await AuthService.logout();
      router.push('/admin/login');
    }
  };

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Security & Password Credentials</h3>
            <p className="text-xs text-slate-500 font-medium">Update your admin authentication password and manage active dashboard sessions.</p>
          </div>
        </div>
      </div>

      {serverError && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-800 font-medium">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs text-emerald-800 font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        <FormInput
          label="Current Password"
          type="password"
          placeholder="••••••••"
          error={errors.currentPassword?.message}
          {...register('currentPassword')}
        />

        <FormInput
          label="New Password"
          type="password"
          placeholder="••••••••"
          error={errors.newPassword?.message}
          {...register('newPassword')}
        />

        <FormInput
          label="Confirm New Password"
          type="password"
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto px-4 py-3 sm:py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-2 transition-all min-h-[44px] sm:min-h-0 disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
              <span>Updating Password...</span>
            </>
          ) : (
            <>
              <KeyRound className="w-4 h-4 text-sky-400" />
              <span>Update Password</span>
            </>
          )}
        </button>
      </form>

      {/* Active Session Info */}
      <div className="pt-6 border-t border-slate-100 space-y-3">
        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Active Admin Session</h4>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <span className="font-bold text-slate-900 block">Current Web Browser Session</span>
            <span className="text-slate-500 font-medium">Logged in via Supabase Cookie Auth • Active Now</span>
          </div>
          <button
            onClick={handleLogoutAll}
            className="w-full sm:w-auto px-3.5 py-2.5 sm:py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl sm:rounded-lg font-semibold flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-0 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout Session</span>
          </button>
        </div>
      </div>
    </div>
  );
};
