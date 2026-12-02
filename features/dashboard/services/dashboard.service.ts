import { supabaseClient } from '@/lib/supabase/client';
import { ApiResponse } from '@/types/database.types';
import {
  Appointment,
  Patient,
  DashboardSummary,
  FollowUpsCategorized,
  FollowUpWithPatient,
  ActivityItem,
  NotificationItem,
  DateFilterOption,
  StatusFilterOption,
  SearchResultItem,
} from '../types';

export class DashboardService {
  static async getSummary(): Promise<ApiResponse<DashboardSummary>> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];

      const [appointmentsRes, patientsRes, followUpsRes, todaysRes] = await Promise.all([
        supabaseClient.from('appointments').select('status'),
        supabaseClient.from('patients').select('id, status'),
        supabaseClient.from('follow_ups').select('id, status, due_date'),
        supabaseClient.from('appointments').select('id', { count: 'exact' }).eq('appointment_date', todayStr),
      ]);

      const appointments = appointmentsRes.data || [];
      const patients = patientsRes.data || [];
      const followUps = followUpsRes.data || [];

      const summary: DashboardSummary = {
        totalAppointments: appointments.length,
        todaysAppointments: todaysRes.count || 0,
        pendingAppointments: appointments.filter((a) => a.status === 'Pending').length,
        confirmedAppointments: appointments.filter((a) => a.status === 'Confirmed').length,
        completedAppointments: appointments.filter((a) => a.status === 'Completed').length,
        cancelledAppointments: appointments.filter((a) => a.status === 'Cancelled').length,
        todaysFollowUps: followUps.filter((f) => f.due_date === todayStr && f.status !== 'Completed').length,
        overdueFollowUps: followUps.filter((f) => f.due_date < todayStr && f.status !== 'Completed').length,
        upcomingFollowUps: followUps.filter((f) => f.due_date > todayStr && f.status !== 'Completed').length,
        totalPatients: patients.length,
        activePatients: patients.filter((p) => p.status === 'Active').length,
      };

      return { success: true, data: summary };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch dashboard metrics';
      return { success: false, error: message };
    }
  }

  static async getTodaysAppointments(
    dateFilter: DateFilterOption = 'today',
    statusFilter: StatusFilterOption = 'all'
  ): Promise<ApiResponse<Appointment[]>> {
    try {
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];

      let query = supabaseClient.from('appointments').select('*');

      if (dateFilter === 'today') {
        query = query.eq('appointment_date', todayStr);
      } else if (dateFilter === 'tomorrow') {
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        query = query.eq('appointment_date', tomorrow.toISOString().split('T')[0]);
      } else if (dateFilter === 'week') {
        const weekEnd = new Date(today);
        weekEnd.setDate(weekEnd.getDate() + 7);
        query = query.gte('appointment_date', todayStr).lte('appointment_date', weekEnd.toISOString().split('T')[0]);
      }

      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      query = query.order('appointment_time', { ascending: true }).limit(10);

      const { data, error } = await query;
      if (error) return { success: false, error: error.message };
      return { success: true, data: data || [] };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch appointments widget';
      return { success: false, error: message };
    }
  }

  static async getFollowUpsOverview(): Promise<ApiResponse<FollowUpsCategorized>> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];

      const { data: followUps, error } = await supabaseClient
        .from('follow_ups')
        .select('*')
        .order('due_date', { ascending: true });

      if (error) return { success: false, error: error.message };

      // Fetch patient profiles for follow ups
      const patientIds = Array.from(new Set((followUps || []).map((f) => f.patient_id)));
      let patientsMap: Record<string, Patient> = {};

      if (patientIds.length > 0) {
        const { data: patients } = await supabaseClient
          .from('patients')
          .select('*')
          .in('id', patientIds);

        if (patients) {
          patientsMap = patients.reduce((acc, p) => ({ ...acc, [p.id]: p }), {});
        }
      }

      const withPatients: FollowUpWithPatient[] = (followUps || []).map((f) => ({
        ...f,
        patient: patientsMap[f.patient_id] || null,
      }));

      const categorized: FollowUpsCategorized = {
        today: withPatients.filter((f) => f.due_date === todayStr && f.status !== 'Completed'),
        overdue: withPatients.filter((f) => f.due_date < todayStr && f.status !== 'Completed'),
        upcoming: withPatients.filter((f) => f.due_date > todayStr && f.status !== 'Completed'),
        completed: withPatients.filter((f) => f.status === 'Completed'),
      };

      return { success: true, data: categorized };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch follow-ups overview';
      return { success: false, error: message };
    }
  }

  static async getRecentPatients(): Promise<ApiResponse<Patient[]>> {
    try {
      const { data, error } = await supabaseClient
        .from('patients')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      if (error) return { success: false, error: error.message };
      return { success: true, data: data || [] };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch recent patients';
      return { success: false, error: message };
    }
  }

  static async getActivityTimeline(): Promise<ApiResponse<ActivityItem[]>> {
    try {
      const [appointmentsRes, followUpsRes, patientsRes] = await Promise.all([
        supabaseClient.from('appointments').select('*').order('updated_at', { ascending: false }).limit(5),
        supabaseClient.from('follow_ups').select('*').order('updated_at', { ascending: false }).limit(5),
        supabaseClient.from('patients').select('*').order('created_at', { ascending: false }).limit(5),
      ]);

      const activities: ActivityItem[] = [];

      (appointmentsRes.data || []).forEach((apt) => {
        activities.push({
          id: `apt_${apt.id}_${apt.updated_at}`,
          type: apt.status === 'Pending' ? 'appointment_booked' : 'appointment_status',
          title: `Appointment ${apt.status}`,
          description: `${apt.patient_name} - ${apt.treatment} (${apt.appointment_time})`,
          timestamp: new Date(apt.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actor: 'System / Admin',
          status: apt.status,
        });
      });

      (followUpsRes.data || []).forEach((fu) => {
        activities.push({
          id: `fu_${fu.id}_${fu.updated_at}`,
          type: fu.status === 'Completed' ? 'followup_completed' : 'followup_created',
          title: `Follow-up ${fu.status}`,
          description: fu.title,
          timestamp: new Date(fu.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actor: 'Doctor / Admin',
          status: fu.status,
        });
      });

      (patientsRes.data || []).forEach((p) => {
        activities.push({
          id: `pat_${p.id}_${p.created_at}`,
          type: 'patient_created',
          title: 'New Patient Registered',
          description: `${p.full_name} (${p.phone})`,
          timestamp: new Date(p.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actor: 'Front Desk',
          status: 'Active',
        });
      });

      activities.sort((a, b) => (a.id < b.id ? 1 : -1));

      return { success: true, data: activities.slice(0, 8) };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch activity timeline';
      return { success: false, error: message };
    }
  }

  static async getNotifications(): Promise<ApiResponse<NotificationItem[]>> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];

      const [pendingApts, overdueFollowUps, contactMsgs] = await Promise.all([
        supabaseClient.from('appointments').select('*').eq('status', 'Pending').limit(5),
        supabaseClient.from('follow_ups').select('*').lt('due_date', todayStr).neq('status', 'Completed').limit(5),
        supabaseClient.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(5),
      ]);

      const notifications: NotificationItem[] = [];

      (pendingApts.data || []).forEach((apt) => {
        notifications.push({
          id: `notif_apt_${apt.id}`,
          title: 'Pending Appointment Request',
          message: `${apt.patient_name} requested ${apt.treatment} on ${apt.appointment_date}`,
          timestamp: new Date(apt.created_at).toLocaleDateString(),
          type: 'appointment',
          read: false,
          link: '/admin/appointments',
        });
      });

      (overdueFollowUps.data || []).forEach((fu) => {
        notifications.push({
          id: `notif_fu_${fu.id}`,
          title: 'Overdue Follow-up Reminder',
          message: `${fu.title} was due on ${fu.due_date}`,
          timestamp: fu.due_date,
          type: 'followup',
          read: false,
          link: '/admin/follow-ups',
        });
      });

      (contactMsgs.data || []).forEach((msg) => {
        notifications.push({
          id: `notif_msg_${msg.id}`,
          title: 'New Contact Message',
          message: `From ${msg.name}: "${msg.message.substring(0, 40)}..."`,
          timestamp: new Date(msg.created_at).toLocaleDateString(),
          type: 'message',
          read: false,
        });
      });

      return { success: true, data: notifications };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch notifications';
      return { success: false, error: message };
    }
  }

  static async searchAll(query: string): Promise<ApiResponse<SearchResultItem[]>> {
    if (!query || query.trim().length < 2) {
      return { success: true, data: [] };
    }

    try {
      const q = query.trim();
      const results: SearchResultItem[] = [];

      const [aptsRes, patientsRes, followUpsRes] = await Promise.all([
        supabaseClient
          .from('appointments')
          .select('*')
          .or(`patient_name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,treatment.ilike.%${q}%`)
          .limit(5),
        supabaseClient
          .from('patients')
          .select('*')
          .or(`full_name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%`)
          .limit(5),
        supabaseClient
          .from('follow_ups')
          .select('*')
          .or(`title.ilike.%${q}%,notes.ilike.%${q}%`)
          .limit(5),
      ]);

      (aptsRes.data || []).forEach((apt) => {
        results.push({
          id: `search_apt_${apt.id}`,
          type: 'appointment',
          title: apt.patient_name,
          subtitle: `${apt.treatment} • ${apt.appointment_date} ${apt.appointment_time}`,
          details: `Status: ${apt.status} | Phone: ${apt.phone}`,
          href: '/admin/appointments',
        });
      });

      (patientsRes.data || []).forEach((pat) => {
        results.push({
          id: `search_pat_${pat.id}`,
          type: 'patient',
          title: pat.full_name,
          subtitle: `Code: ${pat.patient_code || 'N/A'} • ${pat.phone}`,
          details: `${pat.email} | Status: ${pat.status}`,
          href: '/admin/patients',
        });
      });

      (followUpsRes.data || []).forEach((fu) => {
        results.push({
          id: `search_fu_${fu.id}`,
          type: 'followup',
          title: fu.title,
          subtitle: `Due: ${fu.due_date} • Priority: ${fu.priority}`,
          details: `Status: ${fu.status}`,
          href: '/admin/follow-ups',
        });
      });

      return { success: true, data: results };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Search failed';
      return { success: false, error: message };
    }
  }
}
