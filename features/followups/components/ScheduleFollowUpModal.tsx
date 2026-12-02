'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { scheduleFollowUpSchema, ScheduleFollowUpFormData } from '../validation/followup.schema';
import { FollowUpService } from '../services/followup.service';
import { Modal } from '@/components/admin/Modal';
import { FormInput } from '@/components/admin/form/Input';
import { FormSelect } from '@/components/admin/form/Select';
import { Calendar, Clock, Loader2, AlertCircle, Plus } from 'lucide-react';
import { supabaseClient } from '@/lib/supabase/client';
import { Patient } from '../types';

export interface ScheduleFollowUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const ScheduleFollowUpModal: React.FC<ScheduleFollowUpModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoadingPatients, setIsLoadingPatients] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ScheduleFollowUpFormData>({
    resolver: zodResolver(scheduleFollowUpSchema),
    defaultValues: {
      patient_id: '',
      title: 'Post-treatment Care Checkup',
      due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      priority: 'Medium',
      notes: '',
    },
  });

  React.useEffect(() => {
    if (isOpen) {
      setIsLoadingPatients(true);
      supabaseClient
        .from('patients')
        .select('*')
        .order('full_name', { ascending: true })
        .then(({ data }) => {
          setPatients(data || []);
          if (data && data.length > 0) {
            setValue('patient_id', data[0].id);
          }
          setIsLoadingPatients(false);
        });
    }
  }, [isOpen, setValue]);

  if (!isOpen) return null;

  const setNextDateDays = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setValue('due_date', d.toISOString().split('T')[0]);
  };

  const onSubmit = async (data: ScheduleFollowUpFormData) => {
    setIsSubmitting(true);
    setServerError(null);

    const res = await FollowUpService.create({
      patient_id: data.patient_id,
      title: data.title,
      due_date: data.due_date,
      priority: data.priority,
      notes: data.notes || null,
      status: 'Pending',
    });

    setIsSubmitting(false);

    if (res.success) {
      if (onSuccess) onSuccess();
      onClose();
    } else {
      setServerError(res.error || 'Failed to schedule follow-up');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Schedule New Follow-up">
      <div className="space-y-4">
        {serverError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-800 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormSelect
            label="Select Patient"
            options={patients.map((p) => ({
              label: `${p.full_name} (${p.phone})`,
              value: p.id,
            }))}
            error={errors.patient_id?.message}
            {...register('patient_id')}
          />

          <FormInput
            label="Follow-up Title"
            placeholder="e.g. Veneer Sensitivity & Cleaning Check"
            error={errors.title?.message}
            {...register('title')}
          />

          {/* Date Presets */}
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
              <button
                type="button"
                onClick={() => setNextDateDays(30)}
                className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 font-semibold"
              >
                After 30 Days
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormInput
              label="Reminder Due Date"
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
            <label className="block text-xs font-semibold text-slate-700">Follow-up Instructions & Notes</label>
            <textarea
              rows={2}
              placeholder="Internal instructions for doctor or receptionist when performing checkup..."
              className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
              {...register('notes')}
            />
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
                  <span>Scheduling...</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Schedule Follow-up</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};
