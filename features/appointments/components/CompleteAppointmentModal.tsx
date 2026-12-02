'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { scheduleFollowUpSchema, ScheduleFollowUpFormData } from '../validation/appointment.schema';
import { AppointmentService } from '../services/appointment.service';
import { Appointment } from '../types';
import { Modal } from '@/components/admin/Modal';
import { FormInput } from '@/components/admin/form/Input';
import { FormSelect } from '@/components/admin/form/Select';
import { CheckCircle2, Clock, Calendar, Loader2, AlertCircle } from 'lucide-react';

export interface CompleteAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
  onSuccess?: () => void;
}

export const CompleteAppointmentModal: React.FC<CompleteAppointmentModalProps> = ({
  isOpen,
  onClose,
  appointment,
  onSuccess,
}) => {
  const [wantFollowUp, setWantFollowUp] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ScheduleFollowUpFormData>({
    resolver: zodResolver(scheduleFollowUpSchema),
    defaultValues: {
      due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      title: appointment ? `Post-op Checkup: ${appointment.treatment}` : 'Post-treatment Follow-up',
      priority: 'Medium',
      notes: '',
    },
  });

  React.useEffect(() => {
    if (appointment) {
      reset({
        due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        title: `Post-op Checkup: ${appointment.treatment}`,
        priority: 'Medium',
        notes: '',
      });
    }
  }, [appointment, reset]);

  if (!isOpen || !appointment) return null;

  const handleCompleteOnly = async () => {
    setIsSubmitting(true);
    setServerError(null);
    const res = await AppointmentService.updateStatus(appointment.id, 'Completed');
    setIsSubmitting(false);

    if (res.success) {
      if (onSuccess) onSuccess();
      handleCloseModal();
    } else {
      setServerError(res.error || 'Failed to complete appointment');
    }
  };

  const onSubmitFollowUp = async (data: ScheduleFollowUpFormData) => {
    setIsSubmitting(true);
    setServerError(null);

    // Mark appointment completed
    const statusRes = await AppointmentService.updateStatus(appointment.id, 'Completed');
    if (!statusRes.success) {
      setIsSubmitting(false);
      setServerError(statusRes.error || 'Failed to complete appointment');
      return;
    }

    // Insert follow up record
    const followUpRes = await AppointmentService.createFollowUp(appointment, data);
    setIsSubmitting(false);

    if (followUpRes.success) {
      if (onSuccess) onSuccess();
      handleCloseModal();
    } else {
      setServerError(followUpRes.error || 'Failed to save follow-up reminder');
    }
  };

  const handleCloseModal = () => {
    setWantFollowUp(null);
    setServerError(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleCloseModal} title="Complete Appointment">
      <div className="space-y-4">
        {serverError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-800 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        {wantFollowUp === null && (
          <div className="space-y-4 py-2">
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-emerald-900">Marking Appointment as Completed</h4>
                <p className="text-xs text-emerald-700 font-medium mt-0.5">
                  Patient: <span className="font-bold">{appointment.patient_name}</span> ({appointment.treatment})
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-700 font-bold text-center">
              Would you like to schedule a follow-up reminder for this patient?
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleCompleteOnly}
                className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold border border-slate-200 transition-all text-center"
              >
                No, Complete Only
              </button>
              <button
                type="button"
                onClick={() => setWantFollowUp(true)}
                className="py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-all text-center flex items-center justify-center gap-1.5"
              >
                <Clock className="w-4 h-4" />
                <span>Yes, Schedule Follow-up</span>
              </button>
            </div>
          </div>
        )}

        {wantFollowUp === true && (
          <form onSubmit={handleSubmit(onSubmitFollowUp)} className="space-y-4">
            <div className="bg-sky-50 p-3 rounded-xl border border-sky-100 text-xs text-sky-900 font-medium flex items-center justify-between">
              <span>Scheduling follow-up for {appointment.patient_name}</span>
              <button
                type="button"
                onClick={() => setWantFollowUp(null)}
                className="text-sky-700 underline font-semibold text-[11px]"
              >
                Change Option
              </button>
            </div>

            <FormInput
              label="Follow-up Title"
              placeholder="e.g. Post-op Checkup: Veneer Sensitivity"
              error={errors.title?.message}
              {...register('title')}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormInput
                label="Reminder Date"
                type="date"
                error={errors.due_date?.message}
                {...register('due_date')}
              />

              <FormSelect
                label="Priority Level"
                options={[
                  { label: 'Medium Priority', value: 'Medium' },
                  { label: 'Low Priority', value: 'Low' },
                  { label: 'High Priority', value: 'High' },
                  { label: 'Urgent Priority', value: 'Urgent' },
                ]}
                error={errors.priority?.message}
                {...register('priority')}
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Follow-up Notes & Instructions</label>
              <textarea
                rows={2}
                placeholder="Notes for doctor or receptionist when conducting follow-up..."
                className="w-full p-3 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                {...register('notes')}
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={handleCloseModal}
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
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Save & Complete</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
};
