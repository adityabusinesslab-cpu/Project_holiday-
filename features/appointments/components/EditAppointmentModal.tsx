'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { appointmentSchema, AppointmentFormData } from '../validation/appointment.schema';
import { AppointmentService } from '../services/appointment.service';
import { Appointment } from '../types';
import { Modal } from '@/components/admin/Modal';
import { FormInput } from '@/components/admin/form/Input';
import { FormSelect } from '@/components/admin/form/Select';
import { Save, Loader2, AlertCircle } from 'lucide-react';

export interface EditAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
  onSuccess?: () => void;
}

export const EditAppointmentModal: React.FC<EditAppointmentModalProps> = ({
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
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  React.useEffect(() => {
    if (appointment) {
      reset({
        patient_name: appointment.patient_name,
        phone: appointment.phone,
        email: appointment.email,
        age: appointment.age || '',
        gender: appointment.gender || '',
        treatment: appointment.treatment,
        preferred_doctor: appointment.preferred_doctor || '',
        appointment_date: appointment.appointment_date,
        appointment_time: appointment.appointment_time,
        reason_for_visit: appointment.reason_for_visit || '',
        additional_notes: appointment.additional_notes || '',
        status: appointment.status,
      });
    }
  }, [appointment, reset]);

  if (!isOpen || !appointment) return null;

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    setServerError(null);

    const res = await AppointmentService.update(appointment.id, data);
    setIsSubmitting(false);

    if (res.success) {
      if (onSuccess) onSuccess();
      onClose();
    } else {
      setServerError(res.error || 'Failed to update appointment');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Appointment Information">
      <div className="space-y-4">
        {serverError && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-800 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormInput
              label="Patient Full Name"
              error={errors.patient_name?.message}
              {...register('patient_name')}
            />
            <FormInput
              label="Contact Phone"
              error={errors.phone?.message}
              {...register('phone')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormInput
              label="Email Address"
              type="email"
              error={errors.email?.message}
              {...register('email')}
            />
            <FormInput
              label="Age"
              placeholder="e.g. 34"
              error={errors.age?.message}
              {...register('age')}
            />
            <FormSelect
              label="Gender"
              options={[
                { label: 'Select Gender', value: '' },
                { label: 'Male', value: 'Male' },
                { label: 'Female', value: 'Female' },
                { label: 'Other', value: 'Other' },
              ]}
              error={errors.gender?.message}
              {...register('gender')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FormSelect
              label="Treatment Category"
              options={[
                { label: 'Porcelain Veneers', value: 'Porcelain Veneers' },
                { label: 'Dental Implants', value: 'Dental Implants' },
                { label: 'Invisalign', value: 'Invisalign' },
                { label: 'Full Mouth Rehab', value: 'Full Mouth Rehab' },
                { label: 'Root Canal Treatment', value: 'Root Canal Treatment' },
                { label: 'Teeth Whitening', value: 'Teeth Whitening' },
                { label: 'General Consultation', value: 'General Consultation' },
              ]}
              error={errors.treatment?.message}
              {...register('treatment')}
            />
            <FormSelect
              label="Assigned Specialist"
              options={[
                { label: 'First Available Specialist', value: 'First Available Specialist' },
                { label: 'Dr. Sarah Mitchell', value: 'Dr. Sarah Mitchell' },
                { label: 'Dr. Alex Vance', value: 'Dr. Alex Vance' },
              ]}
              error={errors.preferred_doctor?.message}
              {...register('preferred_doctor')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <FormInput
              label="Appointment Date"
              type="date"
              error={errors.appointment_date?.message}
              {...register('appointment_date')}
            />
            <FormInput
              label="Appointment Time"
              placeholder="e.g. 10:30 AM"
              error={errors.appointment_time?.message}
              {...register('appointment_time')}
            />
            <FormSelect
              label="Appointment Status"
              options={[
                { label: 'Pending', value: 'Pending' },
                { label: 'Confirmed', value: 'Confirmed' },
                { label: 'Completed', value: 'Completed' },
                { label: 'Cancelled', value: 'Cancelled' },
                { label: 'Rejected', value: 'Rejected' },
              ]}
              error={errors.status?.message}
              {...register('status')}
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">Reason for Visit</label>
            <input
              type="text"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              {...register('reason_for_visit')}
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-semibold text-slate-700">Doctor Internal Notes</label>
            <textarea
              rows={2}
              className="w-full p-3 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
              {...register('additional_notes')}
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
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};
