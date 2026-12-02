'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { doctorProfileSchema, DoctorProfileFormData } from '../validation/settings.schema';
import { DoctorProfile } from '../types';
import { FormInput } from '@/components/admin/form/Input';
import { Save, Stethoscope } from 'lucide-react';

export interface DoctorProfileFormProps {
  initialData: DoctorProfile;
  onSave: (data: DoctorProfile) => void;
}

export const DoctorProfileForm: React.FC<DoctorProfileFormProps> = ({ initialData, onSave }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DoctorProfileFormData>({
    resolver: zodResolver(doctorProfileSchema),
    defaultValues: initialData,
  });

  const onSubmit = (data: DoctorProfileFormData) => {
    onSave({
      doctorName: data.doctorName,
      qualification: data.qualification,
      experienceYears: data.experienceYears,
      specialization: data.specialization,
      biography: data.biography || '',
      languages: data.languages || '',
      consultationFee: data.consultationFee,
      availableDays: data.availableDays || '',
      availableHours: data.availableHours || '',
      socialLinks: initialData.socialLinks || {},
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-sky-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Lead Specialist Profile</h3>
            <p className="text-xs text-slate-500 font-medium">Doctor credentials, clinical background, and consultation fee settings.</p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-all min-h-[42px] sm:min-h-0"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Doctor Profile</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Doctor Full Name & Degree"
          placeholder="e.g. Dr. Sarah Mitchell, DDS"
          error={errors.doctorName?.message}
          {...register('doctorName')}
        />
        <FormInput
          label="Qualification & Degree"
          placeholder="e.g. DDS, Harvard School of Dental Medicine"
          error={errors.qualification?.message}
          {...register('qualification')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FormInput
          label="Years of Experience"
          type="number"
          error={errors.experienceYears?.message}
          {...register('experienceYears')}
        />
        <FormInput
          label="Specialization Field"
          placeholder="e.g. Cosmetic Dentistry & Implantology"
          error={errors.specialization?.message}
          {...register('specialization')}
        />
        <FormInput
          label="Consultation Fee ($)"
          type="number"
          error={errors.consultationFee?.message}
          {...register('consultationFee')}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-700">Clinical Biography</label>
        <textarea
          rows={4}
          placeholder="Detailed background, honors, and patient care approach..."
          className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
          {...register('biography')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FormInput
          label="Languages Spoken"
          placeholder="e.g. English, French, Spanish"
          error={errors.languages?.message}
          {...register('languages')}
        />
        <FormInput
          label="Available Days Summary"
          placeholder="e.g. Monday - Saturday"
          error={errors.availableDays?.message}
          {...register('availableDays')}
        />
        <FormInput
          label="Available Hours Summary"
          placeholder="e.g. 9:00 AM - 6:00 PM"
          error={errors.availableHours?.message}
          {...register('availableHours')}
        />
      </div>
    </form>
  );
};
