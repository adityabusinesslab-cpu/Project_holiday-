'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { rescheduleSchema, RescheduleFormData } from '../validation/appointment.schema';
import { AppointmentService } from '../services/appointment.service';
import { Appointment } from '../types';
import { Modal } from '@/components/admin/Modal';
import { FormInput } from '@/components/admin/form/Input';
import { CalendarDays, Clock, Loader2, AlertCircle } from 'lucide-react';

export interface RescheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
  onSuccess?: () => void;
}

export const RescheduleModal: React.FC<RescheduleModalProps> = ({
  isOpen,
  onClose,
  appointment,
  onSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RescheduleFormData>({
    resolver: zodResolver(rescheduleSchema),
    defaultValues: {
      appointment_date: appointment?.appointment_date || '',
      appointment_time: appointment?.appointment_time || '',
      reason: '',
    },
  });

  React.useEffect(() => {
    if (appointment) {
      reset({
        appointment_date: appointment.appointment_date,
        appointment_time: appointment.appointment_time,
        reason: '',
      });
    }
  }, [appointment, reset]);

  if (!isOpen || !appointment) return null;

  const onSubmit = async (data: RescheduleFormData) => {
    setIsSubmitting(true);
    setServerError(null);

    const res = await AppointmentService.reschedule(
      appointment.id,
      data.appointment_date,
      data.appointment_time,
      data.reason
    );

    setIsSubmitting(false);

    if (res.success) {
      if (onSuccess) onSuccess();
      onClose();
    } else {
      setServerError(res.error || 'Failed to reschedule appointment');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reschedule Appointment">
      <div className="space-y-4">
        <div className="bg-sky-50 p-3 rounded-xl border border-sky-100 text-xs text-sky-900 font-medium">
          Rescheduling appointment for <span className="font-bold">{appointment.patient_name}</span> ({appointment.treatment}).
        </div>

        {serverError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-800 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormInput
              label="New Appointment Date"
              type="date"
              error={errors.appointment_date?.message}
              {...register('appointment_date')}
            />
            <FormInput
              label="New Appointment Time"
              type="text"
              placeholder="e.g. 10:30 AM"
              error={errors.appointment_time?.message}
              {...register('appointment_time')}
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">Reason for Rescheduling</label>
            <textarea
              rows={3}
              placeholder="e.g. Patient requested time shift due to conflict..."
              className="w-full p-3 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
              {...register('reason')}
            />
            {errors.reason && <p className="text-[11px] font-medium text-rose-600">{errors.reason.message}</p>}
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-xs flex items-center gap-1.5 transition-colors disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Rescheduling...</span>
                </>
              ) : (
                <>
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Confirm Reschedule</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};
