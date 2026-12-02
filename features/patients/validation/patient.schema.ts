import { z } from 'zod';

export const patientSchema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  age: z.number().min(0).max(120).optional(),
  gender: z.string().optional(),
  blood_group: z.string().optional(),
  address: z.string().optional(),
  medical_history: z.string().optional(),
  status: z.enum(['Active', 'Inactive', 'Archived']).default('Active'),
});

export type PatientFormData = z.infer<typeof patientSchema>;
