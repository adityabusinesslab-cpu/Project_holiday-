'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { appointmentRulesSchema, AppointmentRulesFormData } from '../validation/settings.schema';
import { AppointmentRules } from '../types';
import { FormInput } from '@/components/admin/form/Input';
import { Save, CalendarDays } from 'lucide-react';

export interface AppointmentRulesFormProps {
  initialData: AppointmentRules;
  onSave: (data: AppointmentRules) => void;
}

export const AppointmentRulesForm: React.FC<AppointmentRulesFormProps> = ({ initialData, onSave }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AppointmentRulesFormData>({
    resolver: zodResolver(appointmentRulesSchema),
    defaultValues: initialData,
  });

  const onSubmit = (data: AppointmentRulesFormData) => {
    onSave({
      durationMinutes: data.durationMinutes,
      bufferMinutes: data.bufferMinutes,
      maxPerDay: data.maxPerDay,
      advanceBookingLimitDays: data.advanceBookingLimitDays,
      minNoticeHours: data.minNoticeHours,
      cancellationPolicy: data.cancellationPolicy || '',
      reschedulePolicy: data.reschedulePolicy || '',
      slotIntervalMinutes: data.slotIntervalMinutes,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200/80 shadow-sm space-y-6 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-sky-600 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Appointment & Scheduling Rules</h3>
            <p className="text-xs text-slate-500 font-medium">Configure booking limits, slot durations, buffer intervals, and cancellation rules.</p>
          </div>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-all min-h-[42px] sm:min-h-0"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Rules</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <FormInput
          label="Default Duration (Min)"
          type="number"
          error={errors.durationMinutes?.message}
          {...register('durationMinutes')}
        />
        <FormInput
          label="Buffer Time (Min)"
          type="number"
          error={errors.bufferMinutes?.message}
          {...register('bufferMinutes')}
        />
        <FormInput
          label="Time Slot Interval (Min)"
          type="number"
          error={errors.slotIntervalMinutes?.message}
          {...register('slotIntervalMinutes')}
        />
        <FormInput
          label="Max Per Day"
          type="number"
          error={errors.maxPerDay?.message}
          {...register('maxPerDay')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput
          label="Advance Booking Limit (Days)"
          type="number"
          error={errors.advanceBookingLimitDays?.message}
          {...register('advanceBookingLimitDays')}
        />
        <FormInput
          label="Minimum Notice for Booking (Hours)"
          type="number"
          error={errors.minNoticeHours?.message}
          {...register('minNoticeHours')}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-700">Cancellation Policy</label>
        <textarea
          rows={2}
          placeholder="Terms for cancelling appointments..."
          className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          {...register('cancellationPolicy')}
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-semibold text-slate-700">Reschedule Policy</label>
        <textarea
          rows={2}
          placeholder="Terms for rescheduling appointments..."
          className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          {...register('reschedulePolicy')}
        />
      </div>
    </form>
  );
};
