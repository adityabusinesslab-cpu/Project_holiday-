import { Database } from '@/types/database.types';

export type Appointment = Database['public']['Tables']['appointments']['Row'];
export type Patient = Database['public']['Tables']['patients']['Row'];
export type FollowUp = Database['public']['Tables']['follow_ups']['Row'];

export type FollowUpWithPatient = FollowUp & {
  patient?: Patient | null;
};

export interface DashboardSummary {
  totalAppointments: number;
  todaysAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  todaysFollowUps: number;
  overdueFollowUps: number;
  upcomingFollowUps: number;
  totalPatients: number;
  activePatients: number;
}

export interface FollowUpsCategorized {
  today: FollowUpWithPatient[];
  overdue: FollowUpWithPatient[];
  upcoming: FollowUpWithPatient[];
  completed: FollowUpWithPatient[];
}

export interface ActivityItem {
  id: string;
  type: 'appointment_booked' | 'appointment_status' | 'patient_created' | 'followup_created' | 'followup_completed' | 'message_received';
  title: string;
  description: string;
  timestamp: string;
  actor?: string;
  status?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'appointment' | 'followup' | 'message';
  read: boolean;
  link?: string;
}

export type DateFilterOption = 'today' | 'tomorrow' | 'week' | 'all';
export type StatusFilterOption = 'all' | 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface SearchResultItem {
  id: string;
  type: 'appointment' | 'patient' | 'followup';
  title: string;
  subtitle: string;
  details: string;
  href: string;
}

export interface DashboardState {
  summary: DashboardSummary | null;
  todaysAppointments: Appointment[];
  followUps: FollowUpsCategorized;
  recentPatients: Patient[];
  activities: ActivityItem[];
  notifications: NotificationItem[];
  isLoading: boolean;
  error: string | null;
}
