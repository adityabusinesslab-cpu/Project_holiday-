import { z } from 'zod';

export const generalSettingsSchema = z.object({
  clinicName: z.string().min(2, 'Clinic Name is required'),
  tagline: z.string().optional(),
  description: z.string().optional(),
  phone: z.string().min(10, 'Valid phone number is required'),
  emergencyPhone: z.string().optional(),
  email: z.string().email('Valid email is required'),
  whatsapp: z.string().optional(),
  website: z.string().optional(),
  address: z.string().min(5, 'Clinic address is required'),
  googleMapsUrl: z.string().optional(),
  googleReviewUrl: z.string().optional(),
});

export type GeneralSettingsFormData = z.infer<typeof generalSettingsSchema>;

export const doctorProfileSchema = z.object({
  doctorName: z.string().min(2, 'Doctor name is required'),
  qualification: z.string().min(2, 'Qualification is required'),
  experienceYears: z.coerce.number().min(0, 'Experience must be a positive number'),
  specialization: z.string().min(2, 'Specialization is required'),
  biography: z.string().optional(),
  languages: z.string().optional(),
  consultationFee: z.coerce.number().min(0, 'Consultation fee must be non-negative'),
  availableDays: z.string().optional(),
  availableHours: z.string().optional(),
});

export type DoctorProfileFormData = z.infer<typeof doctorProfileSchema>;

export const appointmentRulesSchema = z.object({
  durationMinutes: z.coerce.number().min(15, 'Minimum 15 minutes required'),
  bufferMinutes: z.coerce.number().min(0, 'Buffer time must be non-negative'),
  maxPerDay: z.coerce.number().min(1, 'At least 1 appointment per day required'),
  advanceBookingLimitDays: z.coerce.number().min(1, 'At least 1 day in advance required'),
  minNoticeHours: z.coerce.number().min(0),
  cancellationPolicy: z.string().optional(),
  reschedulePolicy: z.string().optional(),
  slotIntervalMinutes: z.coerce.number().min(15),
});

export type AppointmentRulesFormData = z.infer<typeof appointmentRulesSchema>;

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(6, 'Current password must be at least 6 characters'),
    newPassword: z.string().min(6, 'New password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Confirm password must be at least 6 characters'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'New passwords do not match',
    path: ['confirmPassword'],
  });

export type PasswordChangeFormData = z.infer<typeof passwordChangeSchema>;

export const adminAccountSchema = z.object({
  full_name: z.string().min(2, 'Display Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
});

export type AdminAccountFormData = z.infer<typeof adminAccountSchema>;
