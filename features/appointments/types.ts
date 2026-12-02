import { Database } from '@/types/database.types';

export type Appointment = Database['public']['Tables']['appointments']['Row'];
export type AppointmentInsert = Database['public']['Tables']['appointments']['Insert'];
export type AppointmentUpdate = Database['public']['Tables']['appointments']['Update'];

export type AppointmentStatusOption = 'All' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Rejected';
export type DatePresetOption = 'all' | 'today' | 'tomorrow' | 'week' | 'month';

export interface AppointmentFilter {
  search?: string;
  status?: AppointmentStatusOption;
  datePreset?: DatePresetOption;
  startDate?: string;
  endDate?: string;
  treatment?: string;
  doctor?: string;
}

export type SortField = 'appointment_date' | 'appointment_time' | 'patient_name' | 'status' | 'created_at';
export type SortOrder = 'asc' | 'desc';

export interface AppointmentSort {
  field: SortField;
  order: SortOrder;
}

export interface AppointmentStats {
  total: number;
  today: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  rejected: number;
  upcoming: number;
}

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  actor?: string;
  status?: string;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface AppointmentState {
  appointments: Appointment[];
  stats: AppointmentStats | null;
  isLoading: boolean;
  error: string | null;
  pagination: PaginationState;
  selectedIds: string[];
}
