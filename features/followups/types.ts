import { Database } from '@/types/database.types';

export type FollowUp = Database['public']['Tables']['follow_ups']['Row'];
export type FollowUpInsert = Database['public']['Tables']['follow_ups']['Insert'];
export type FollowUpUpdate = Database['public']['Tables']['follow_ups']['Update'];
export type Patient = Database['public']['Tables']['patients']['Row'];

export type FollowUpStatusOption =
  | 'All'
  | 'Pending'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled'
  | 'Overdue'
  | 'Due Today'
  | 'Upcoming';

export type FollowUpPriorityOption = 'All' | 'Low' | 'Medium' | 'High' | 'Urgent';
export type DatePresetOption = 'all' | 'today' | 'tomorrow' | 'week' | 'overdue' | 'upcoming';
export type CallOutcomeOption = 'Patient Answered' | 'No Answer' | 'Busy' | 'Wrong Number' | 'Voicemail';

export interface FollowUpWithPatient extends FollowUp {
  patient?: Patient | null;
  patient_name?: string;
  patient_phone?: string;
  patient_email?: string;
  treatment?: string;
}

export interface FollowUpFilter {
  search?: string;
  status?: FollowUpStatusOption;
  priority?: FollowUpPriorityOption;
  datePreset?: DatePresetOption;
  doctor?: string;
}

export type SortField = 'due_date' | 'priority' | 'status' | 'created_at';
export type SortOrder = 'asc' | 'desc';

export interface FollowUpSort {
  field: SortField;
  order: SortOrder;
}

export interface FollowUpStats {
  total: number;
  today: number;
  upcoming: number;
  overdue: number;
  completed: number;
  rescheduled: number;
  missedCalls: number;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface FollowUpState {
  followUps: FollowUpWithPatient[];
  stats: FollowUpStats | null;
  isLoading: boolean;
  error: string | null;
  pagination: PaginationState;
  selectedIds: string[];
}
