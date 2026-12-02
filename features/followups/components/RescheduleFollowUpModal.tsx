'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { rescheduleFollowUpSchema, RescheduleFollowUpFormData } from '../validation/followup.schema';
import { FollowUpService } from '../services/followup.service';
import { FollowUpWithPatient } from '../types';
import { Modal } from '@/components/admin/Modal';
import { FormInput } from '@/components/admin/form/Input';
import { Calendar, Loader2, AlertCircle } from 'lucide-react';

export interface RescheduleFollowUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  followUp: FollowUpWithPatient | null;
  onSuccess?: () => void;
}

export const RescheduleFollowUpModal: React.FC<RescheduleFollowUpModalProps> = ({
  isOpen,
  onClose,
  followUp,
  onSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<RescheduleFollowUpFormData>({
    resolver: zodResolver(rescheduleFollowUpSchema),
  });

  React.useEffect(() => {
    if (followUp) {
      reset({
        due_date: followUp.due_date,
        reason: '',
      });
    }
  }, [followUp, reset]);

  if (!isOpen || !followUp) return null;

  const setNextDateDays = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setValue('due_date', d.toISOString().split('T')[0]);
  };

  const onSubmit = async (data: RescheduleFollowUpFormData) => {
    setIsSubmitting(true);
    setServerError(null);

    const res = await FollowUpService.reschedule(followUp.id, data.due_date, data.reason);
    setIsSubmitting(false);

    if (res.success) {
      if (onSuccess) onSuccess();
      onClose();
    } else {
      setServerError(res.error || 'Failed to reschedule follow-up');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reschedule Follow-up Date">
      <div className="space-y-4">
        <div className="p-3 bg-sky-50 rounded-xl border border-sky-100 text-xs text-sky-900 font-medium">
          Rescheduling follow-up for <span className="font-bold">{followUp.patient_name}</span> ("{followUp.title}").
        </div>

        {serverError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-800 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Quick Date Presets */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">Quick Date Presets</label>
            <div className="flex flex-wrap gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setNextDateDays(1)}
                className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 font-semibold"
              >
                Tomorrow
              </button>
              <button
                type="button"
                onClick={() => setNextDateDays(3)}
                className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 font-semibold"
              >
                After 3 Days
              </button>
              <button
                type="button"
                onClick={() => setNextDateDays(7)}
                className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 font-semibold"
              >
                After 7 Days
              </button>
              <button
                type="button"
                onClick={() => setNextDateDays(15)}
                className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 font-semibold"
              >
                After 15 Days
              </button>
            </div>
          </div>

          <FormInput
            label="New Reminder Due Date"
            type="date"
            error={errors.due_date?.message}
            {...register('due_date')}
          />

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">Reason for Rescheduling</label>
            <textarea
              rows={3}
              placeholder="Record reason (e.g. Patient traveling, requested 1-week postponement)..."
              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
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
                  <Calendar className="w-3.5 h-3.5" />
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
