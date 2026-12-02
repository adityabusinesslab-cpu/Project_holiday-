'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { generalSettingsSchema, GeneralSettingsFormData } from '../validation/settings.schema';
import { GeneralSettings } from '../types';
import { FormInput } from '@/components/admin/form/Input';
import { Save, Building2 } from 'lucide-react';

export interface GeneralSettingsFormProps {
  initialData: GeneralSettings;
  onSave: (data: GeneralSettings) => void;
}

export const GeneralSettingsForm: React.FC<GeneralSettingsFormProps> = ({ initialData, onSave }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GeneralSettingsFormData>({
    resolver: zodResolver(generalSettingsSchema),
    defaultValues: initialData,
  });

  const onSubmit = (data: GeneralSettingsFormData) => {
    onSave({
      clinicName: data.clinicName,
      tagline: data.tagline || '',
      description: data.description || '',
      phone: data.phone,
      emergencyPhone: data.emergencyPhone || '',
      email: data.email,
      whatsapp: data.whatsapp || '',
      website: data.website || '',
      address: data.address,
      googleMapsUrl: data.googleMapsUrl || '',
      googleReviewUrl: data.googleReviewUrl || '',
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-sky-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">General Clinic Profile</h3>
            <p className="text-xs text-slate-500 font-medium">Public details displayed across the website and patient receipts.</p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-all min-h-[42px] sm:min-h-0"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Clinic Name"
          error={errors.clinicName?.message}
          {...register('clinicName')}
        />
        <FormInput
          label="Clinic Tagline"
          placeholder="e.g. Precision Dentistry & Aesthetic Excellence"
          error={errors.tagline?.message}
          {...register('tagline')}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-700">Clinic Description & Mission</label>
        <textarea
          rows={3}
          placeholder="Overview of clinic services and philosophy..."
          className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
          {...register('description')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FormInput
          label="Primary Phone Number"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <FormInput
          label="Emergency Contact Phone"
          error={errors.emergencyPhone?.message}
          {...register('emergencyPhone')}
        />
        <FormInput
          label="Official Email Address"
          type="email"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="WhatsApp Business Number"
          placeholder="e.g. +15552345678"
          error={errors.whatsapp?.message}
          {...register('whatsapp')}
        />
        <FormInput
          label="Official Website URL"
          placeholder="https://elitedental.com"
          error={errors.website?.message}
          {...register('website')}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-700">Clinic Physical Address</label>
        <input
          type="text"
          placeholder="Street, Suite, City, State, ZIP"
          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          {...register('address')}
        />
        {errors.address && <p className="text-[11px] font-medium text-rose-600">{errors.address.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Google Maps Location Embed/Link"
          placeholder="https://maps.google.com/..."
          error={errors.googleMapsUrl?.message}
          {...register('googleMapsUrl')}
        />
        <FormInput
          label="Google Review Page URL"
          placeholder="https://g.page/r/.../review"
          error={errors.googleReviewUrl?.message}
          {...register('googleReviewUrl')}
        />
      </div>
    </form>
  );
};
