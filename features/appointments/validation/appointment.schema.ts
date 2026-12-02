import { z } from 'zod';

export const appointmentStatusSchema = z.enum([
  'Pending',
  'Confirmed',
  'Completed',
  'Cancelled',
  'Rejected',
]);

export const appointmentSchema = z.object({
  patient_name: z.string().min(2, 'Patient name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
  age: z.string().optional().nullable(),
  gender: z.string().optional().nullable(),
  treatment: z.string().min(2, 'Treatment is required'),
  preferred_doctor: z.string().optional().nullable(),
  appointment_date: z.string().min(1, 'Appointment date is required'),
  appointment_time: z.string().min(1, 'Appointment time is required'),
  reason_for_visit: z.string().optional().nullable(),
  additional_notes: z.string().optional().nullable(),
  status: appointmentStatusSchema.default('Pending'),
});

export type AppointmentFormData = z.infer<typeof appointmentSchema>;

export const rescheduleSchema = z.object({
  appointment_date: z.string().min(1, 'New appointment date is required'),
  appointment_time: z.string().min(1, 'New appointment time is required'),
  reason: z.string().min(2, 'Reason for rescheduling is required'),
});

export type RescheduleFormData = z.infer<typeof rescheduleSchema>;

export const scheduleFollowUpSchema = z.object({
  due_date: z.string().min(1, 'Follow-up date is required'),
  title: z.string().min(2, 'Follow-up title is required'),
  notes: z.string().optional(),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).default('Medium'),
});

export type ScheduleFollowUpFormData = z.infer<typeof scheduleFollowUpSchema>;

export const internalNotesSchema = z.object({
  notes: z.string().min(1, 'Clinical note content cannot be empty'),
});

export type InternalNotesFormData = z.infer<typeof internalNotesSchema>;
