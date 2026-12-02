'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminAccountSchema, AdminAccountFormData } from '../validation/settings.schema';
import { Profile } from '../types';
import { SettingsService } from '../services/settings.service';
import { FormInput } from '@/components/admin/form/Input';
import { User, Save, ShieldCheck, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export interface AccountProfileFormProps {
  initialData: Profile | null;
  onSuccess?: () => void;
}

export const AccountProfileForm: React.FC<AccountProfileFormProps> = ({ initialData, onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminAccountFormData>({
    resolver: zodResolver(adminAccountSchema),
    defaultValues: {
      full_name: initialData?.full_name || 'Dr. Abhinav',
      email: initialData?.email || 'adityabusinesslab@gmail.com',
      phone: initialData?.phone || '',
    },
  });

  React.useEffect(() => {
    if (initialData) {
      // Form reset if profile loads
    }
  }, [initialData]);

  const onSubmit = async (data: AdminAccountFormData) => {
    setIsSubmitting(true);
    setServerError(null);
    setSuccessMsg(null);

    const res = await SettingsService.updateAdminProfile({
      full_name: data.full_name,
      email: data.email,
      phone: data.phone || null,
    });

    setIsSubmitting(false);

    if (res.success) {
      setSuccessMsg('Admin profile updated!');
      if (onSuccess) onSuccess();
    } else {
      setServerError(res.error || 'Failed to update profile');
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-sky-600" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Admin Account Profile</h3>
            <p className="text-xs text-slate-500 font-medium">Personal account details, role permissions, and display name.</p>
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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg">
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200/80">
          <div className="w-12 h-12 rounded-full bg-sky-100 border border-sky-200 text-sky-700 font-bold text-lg flex items-center justify-center shrink-0">
            {(initialData?.full_name || 'A').charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-slate-900 text-sm">{initialData?.full_name || 'Dr. Abhinav'}</h4>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800 border border-sky-200 uppercase">
                {initialData?.role || 'admin'}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">{initialData?.email || 'adityabusinesslab@gmail.com'}</p>
          </div>
        </div>

        <FormInput
          label="Display Name"
          error={errors.full_name?.message}
          {...register('full_name')}
        />

        <FormInput
          label="Admin Email Address"
          type="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <FormInput
          label="Phone Number"
          placeholder="e.g. +1 (555) 234-5678"
          error={errors.phone?.message}
          {...register('phone')}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-1.5 transition-all disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Saving Profile...</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span>Save Account Info</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
