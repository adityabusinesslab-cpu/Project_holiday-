import { supabaseClient } from '@/lib/supabase/client';
import { ApiResponse } from '@/types/database.types';
import {
  Appointment,
  AppointmentInsert,
  AppointmentUpdate,
  AppointmentFilter,
  AppointmentSort,
  AppointmentStats,
  PaginationState,
} from '../types';
import { ScheduleFollowUpFormData } from '../validation/appointment.schema';

export class AppointmentService {
  static async getStats(): Promise<ApiResponse<AppointmentStats>> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];

      const { data, error } = await supabaseClient.from('appointments').select('status, appointment_date');
      if (error) return { success: false, error: error.message };

      const all = data || [];
      const stats: AppointmentStats = {
        total: all.length,
        today: all.filter((a) => a.appointment_date === todayStr).length,
        pending: all.filter((a) => a.status === 'Pending').length,
        confirmed: all.filter((a) => a.status === 'Confirmed').length,
        completed: all.filter((a) => a.status === 'Completed').length,
        cancelled: all.filter((a) => a.status === 'Cancelled').length,
        rejected: all.filter((a) => a.status === 'Rejected').length,
        upcoming: all.filter((a) => a.appointment_date > todayStr && a.status !== 'Cancelled' && a.status !== 'Rejected').length,
      };

      return { success: true, data: stats };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch appointment statistics';
      return { success: false, error: message };
    }
  }

  static async getAll(
    filter?: AppointmentFilter,
    sort: AppointmentSort = { field: 'appointment_date', order: 'desc' },
    page: number = 1,
    pageSize: number = 10
  ): Promise<ApiResponse<{ data: Appointment[]; pagination: PaginationState }>> {
    try {
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];

      let query = supabaseClient.from('appointments').select('*', { count: 'exact' });

      // Filters
      if (filter?.status && filter.status !== 'All') {
        query = query.eq('status', filter.status);
      }

      if (filter?.treatment && filter.treatment !== 'All') {
        query = query.eq('treatment', filter.treatment);
      }

      if (filter?.doctor && filter.doctor !== 'All') {
        query = query.eq('preferred_doctor', filter.doctor);
      }

      if (filter?.datePreset) {
        if (filter.datePreset === 'today') {
          query = query.eq('appointment_date', todayStr);
        } else if (filter.datePreset === 'tomorrow') {
          const tomorrow = new Date(today);
          tomorrow.setDate(tomorrow.getDate() + 1);
          query = query.eq('appointment_date', tomorrow.toISOString().split('T')[0]);
        } else if (filter.datePreset === 'week') {
          const weekEnd = new Date(today);
          weekEnd.setDate(weekEnd.getDate() + 7);
          query = query.gte('appointment_date', todayStr).lte('appointment_date', weekEnd.toISOString().split('T')[0]);
        } else if (filter.datePreset === 'month') {
          const monthEnd = new Date(today);
          monthEnd.setDate(monthEnd.getDate() + 30);
          query = query.gte('appointment_date', todayStr).lte('appointment_date', monthEnd.toISOString().split('T')[0]);
        }
      }

      if (filter?.search && filter.search.trim().length > 0) {
        const q = filter.search.trim();
        query = query.or(
          `patient_name.ilike.%${q}%,email.ilike.%${q}%,phone.ilike.%${q}%,treatment.ilike.%${q}%`
        );
      }

      // Sorting
      query = query.order(sort.field, { ascending: sort.order === 'asc' });

      // Pagination
      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;
      query = query.range(from, to);

      const { data, count, error } = await query;
      if (error) return { success: false, error: error.message };

      const totalCount = count || 0;
      const totalPages = Math.ceil(totalCount / pageSize) || 1;

      return {
        success: true,
        data: {
          data: data || [],
          pagination: { page, pageSize, totalCount, totalPages },
        },
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch appointments';
      return { success: false, error: message };
    }
  }

  static async getById(id: string): Promise<ApiResponse<Appointment>> {
    try {
      const { data, error } = await supabaseClient.from('appointments').select('*').eq('id', id).single();
      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch appointment';
      return { success: false, error: message };
    }
  }

  static async updateStatus(id: string, status: Appointment['status']): Promise<ApiResponse<Appointment>> {
    try {
      const { data, error } = await supabaseClient
        .from('appointments')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update appointment status';
      return { success: false, error: message };
    }
  }

  static async reschedule(
    id: string,
    appointment_date: string,
    appointment_time: string,
    reason: string
  ): Promise<ApiResponse<Appointment>> {
    try {
      const { data: existing } = await supabaseClient.from('appointments').select('additional_notes').eq('id', id).single();
      const previousNotes = existing?.additional_notes || '';
      const rescheduleNote = `[Rescheduled on ${new Date().toLocaleDateString()}: ${reason}]`;
      const updatedNotes = previousNotes ? `${previousNotes}\n${rescheduleNote}` : rescheduleNote;

      const { data, error } = await supabaseClient
        .from('appointments')
        .update({
          appointment_date,
          appointment_time,
          additional_notes: updatedNotes,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to reschedule appointment';
      return { success: false, error: message };
    }
  }

  static async updateNotes(id: string, additional_notes: string): Promise<ApiResponse<Appointment>> {
    try {
      const { data, error } = await supabaseClient
        .from('appointments')
        .update({ additional_notes, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update clinical notes';
      return { success: false, error: message };
    }
  }

  static async createFollowUp(
    appointment: Appointment,
    followUpData: ScheduleFollowUpFormData
  ): Promise<ApiResponse<unknown>> {
    try {
      // Lookup or create patient record
      let patientId: string | null = null;
      const { data: patient } = await supabaseClient
        .from('patients')
        .select('id')
        .eq('email', appointment.email)
        .maybeSingle();

      if (patient) {
        patientId = patient.id;
      } else {
        const { data: newPatient } = await supabaseClient
          .from('patients')
          .insert({
            full_name: appointment.patient_name,
            email: appointment.email,
            phone: appointment.phone,
            status: 'Active',
          })
          .select()
          .single();
        if (newPatient) patientId = newPatient.id;
      }

      if (!patientId) {
        return { success: false, error: 'Could not resolve patient for follow-up reminder' };
      }

      const { data, error } = await supabaseClient
        .from('follow_ups')
        .insert({
          patient_id: patientId,
          appointment_id: appointment.id,
          title: followUpData.title,
          due_date: followUpData.due_date,
          priority: followUpData.priority,
          notes: followUpData.notes || null,
          status: 'Pending',
        })
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to schedule follow-up';
      return { success: false, error: message };
    }
  }

  static async create(appointment: AppointmentInsert): Promise<ApiResponse<Appointment>> {
    try {
      const { data, error } = await supabaseClient
        .from('appointments')
        .insert(appointment)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create appointment';
      return { success: false, error: message };
    }
  }

  static async update(id: string, appointment: AppointmentUpdate): Promise<ApiResponse<Appointment>> {
    try {
      const { data, error } = await supabaseClient
        .from('appointments')
        .update({ ...appointment, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update appointment';
      return { success: false, error: message };
    }
  }

  static async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.from('appointments').delete().eq('id', id);
      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete appointment';
      return { success: false, error: message };
    }
  }

  static async bulkUpdateStatus(ids: string[], status: Appointment['status']): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient
        .from('appointments')
        .update({ status, updated_at: new Date().toISOString() })
        .in('id', ids);

      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Bulk status update failed';
      return { success: false, error: message };
    }
  }

  static async bulkDelete(ids: string[]): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.from('appointments').delete().in('id', ids);
      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Bulk delete failed';
      return { success: false, error: message };
    }
  }

  static exportCSV(appointments: Appointment[]) {
    const headers = ['ID', 'Patient Name', 'Phone', 'Email', 'Treatment', 'Doctor', 'Date', 'Time', 'Status', 'Created At'];
    const rows = appointments.map((a) => [
      a.id,
      `"${a.patient_name.replace(/"/g, '""')}"`,
      `"${a.phone}"`,
      `"${a.email}"`,
      `"${a.treatment.replace(/"/g, '""')}"`,
      `"${(a.preferred_doctor || 'First Available').replace(/"/g, '""')}"`,
      a.appointment_date,
      a.appointment_time,
      a.status,
      a.created_at,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `elite_dental_appointments_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
