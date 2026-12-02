import { z } from 'zod';

export const followUpPrioritySchema = z.enum(['Low', 'Medium', 'High', 'Urgent']);
export const followUpStatusSchema = z.enum(['Pending', 'In Progress', 'Completed', 'Cancelled']);

export const scheduleFollowUpSchema = z.object({
  patient_id: z.string().min(1, 'Patient selection is required'),
  title: z.string().min(2, 'Follow-up title is required'),
  due_date: z.string().min(1, 'Due date is required'),
  priority: followUpPrioritySchema.default('Medium'),
  notes: z.string().optional(),
});

export type ScheduleFollowUpFormData = z.infer<typeof scheduleFollowUpSchema>;

export const rescheduleFollowUpSchema = z.object({
  due_date: z.string().min(1, 'New due date is required'),
  reason: z.string().min(2, 'Reason for rescheduling is required'),
});

export type RescheduleFollowUpFormData = z.infer<typeof rescheduleFollowUpSchema>;

export const callOutcomeSchema = z.enum([
  'Patient Answered',
  'No Answer',
  'Busy',
  'Wrong Number',
  'Voicemail',
]);

export const callSummarySchema = z.object({
  outcome: callOutcomeSchema,
  notes: z.string().min(2, 'Call notes are required'),
  schedule_next: z.boolean().default(false),
  next_due_date: z.string().optional(),
  next_title: z.string().optional(),
  next_priority: followUpPrioritySchema.optional(),
  next_notes: z.string().optional(),
});

export type CallSummaryFormData = z.infer<typeof callSummarySchema>;
