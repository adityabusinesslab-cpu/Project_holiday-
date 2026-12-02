'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { callSummarySchema, CallSummaryFormData } from '../validation/followup.schema';
import { FollowUpService } from '../services/followup.service';
import { FollowUpWithPatient, CallOutcomeOption } from '../types';
import { Modal } from '@/components/admin/Modal';
import { FormInput } from '@/components/admin/form/Input';
import { FormSelect } from '@/components/admin/form/Select';
import { Phone, CheckCircle2, Calendar, Loader2, AlertCircle, Clock } from 'lucide-react';

export interface CallSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  followUp: FollowUpWithPatient | null;
  onSuccess?: () => void;
}

export const CallSummaryModal: React.FC<CallSummaryModalProps> = ({
  isOpen,
  onClose,
  followUp,
  onSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const outcomes: { label: string; value: CallOutcomeOption }[] = [
    { label: 'Patient Answered', value: 'Patient Answered' },
    { label: 'No Answer', value: 'No Answer' },
    { label: 'Busy', value: 'Busy' },
    { label: 'Wrong Number', value: 'Wrong Number' },
    { label: 'Voicemail Left', value: 'Voicemail' },
  ];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<CallSummaryFormData>({
    resolver: zodResolver(callSummarySchema),
    defaultValues: {
      outcome: 'Patient Answered',
      notes: '',
      schedule_next: false,
      next_due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      next_title: followUp ? `Follow-up: ${followUp.treatment}` : 'Subsequent Checkup',
      next_priority: 'Medium',
      next_notes: '',
    },
  });

  const selectedOutcome = watch('outcome');
  const scheduleNext = watch('schedule_next');

  React.useEffect(() => {
    if (followUp) {
      reset({
        outcome: 'Patient Answered',
        notes: '',
        schedule_next: false,
        next_due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        next_title: `Follow-up: ${followUp.treatment}`,
        next_priority: 'Medium',
        next_notes: '',
      });
    }
  }, [followUp, reset]);

  if (!isOpen || !followUp) return null;

  const setNextDateDays = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setValue('next_due_date', d.toISOString().split('T')[0]);
  };

  const onSubmit = async (data: CallSummaryFormData) => {
    setIsSubmitting(true);
    setServerError(null);

    const res = await FollowUpService.logCallOutcome(followUp.id, data);
    setIsSubmitting(false);

    if (res.success) {
      if (onSuccess) onSuccess();
      onClose();
    } else {
      setServerError(res.error || 'Failed to record call summary');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Call Outcome & Summary">
      <div className="space-y-4">
        {/* Patient Call Target Pill */}
        <div className="p-3.5 bg-sky-50 rounded-xl border border-sky-100 flex items-center justify-between text-xs">
          <div>
            <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider block">Patient Called</span>
            <span className="font-bold text-slate-900 text-sm">{followUp.patient_name}</span>
            <span className="text-slate-500 font-medium ml-2">({followUp.patient_phone})</span>
          </div>
          <Phone className="w-5 h-5 text-sky-600 shrink-0" />
        </div>

        {serverError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-800 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          {/* Call Outcome Selector */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">Call Outcome</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {outcomes.map((item) => (
                <button
                  type="button"
                  key={item.value}
                  onClick={() => setValue('outcome', item.value)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all text-center ${
                    selectedOutcome === item.value
                      ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {errors.outcome && <p className="text-[11px] font-medium text-rose-600">{errors.outcome.message}</p>}
          </div>

          {/* Call Notes */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">Call Notes & Remarks</label>
            <textarea
              rows={3}
              placeholder="Record details of conversation, patient symptoms, or instructions given..."
              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
              {...register('notes')}
            />
            {errors.notes && <p className="text-[11px] font-medium text-rose-600">{errors.notes.message}</p>}
          </div>

          {/* Schedule Next Follow-up Toggle */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
            <div>
              <span className="font-bold text-slate-900 text-xs block">Need another Follow-up?</span>
              <span className="text-[11px] text-slate-500 font-medium">Schedule a subsequent reminder for this patient.</span>
            </div>
            <input
              type="checkbox"
              checked={scheduleNext}
              onChange={(e) => setValue('schedule_next', e.target.checked)}
              className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500 cursor-pointer"
            />
          </div>

          {/* Subsequent Follow-up Details */}
          {scheduleNext && (
            <div className="p-4 bg-sky-50/50 rounded-xl border border-sky-100 space-y-3">
              <h4 className="text-xs font-bold text-sky-900 uppercase tracking-wider">Subsequent Reminder Details</h4>

              <FormInput
                label="Follow-up Title"
                placeholder="e.g. 2-Week Post-op Check"
                error={errors.next_title?.message}
                {...register('next_title')}
              />

              {/* Quick Date Presets */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">Quick Date Presets</label>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setNextDateDays(1)}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 font-semibold"
                  >
                    Tomorrow
                  </button>
                  <button
                    type="button"
                    onClick={() => setNextDateDays(3)}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 font-semibold"
                  >
                    After 3 Days
                  </button>
                  <button
                    type="button"
                    onClick={() => setNextDateDays(7)}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 font-semibold"
                  >
                    After 7 Days
                  </button>
                  <button
                    type="button"
                    onClick={() => setNextDateDays(15)}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 font-semibold"
                  >
                    After 15 Days
                  </button>
                  <button
                    type="button"
                    onClick={() => setNextDateDays(30)}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 font-semibold"
                  >
                    After 30 Days
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormInput
                  label="Reminder Date"
                  type="date"
                  error={errors.next_due_date?.message}
                  {...register('next_due_date')}
                />
                <FormSelect
                  label="Priority Level"
                  options={[
                    { label: 'Medium Priority', value: 'Medium' },
                    { label: 'Low Priority', value: 'Low' },
                    { label: 'High Priority', value: 'High' },
                    { label: 'Urgent Priority', value: 'Urgent' },
                  ]}
                  error={errors.next_priority?.message}
                  {...register('next_priority')}
                />
              </div>
            </div>
          )}

          {/* Form Actions */}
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
                  <span>Saving Summary...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Save Call Summary</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};
