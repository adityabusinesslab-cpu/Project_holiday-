import { supabaseClient } from '@/lib/supabase/client';
import { ApiResponse } from '@/types/database.types';
import {
  FollowUp,
  FollowUpInsert,
  FollowUpUpdate,
  FollowUpWithPatient,
  FollowUpFilter,
  FollowUpSort,
  FollowUpStats,
  PaginationState,
} from '../types';
import { CallSummaryFormData } from '../validation/followup.schema';

export class FollowUpService {
  static async getStats(): Promise<ApiResponse<FollowUpStats>> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];

      const { data, error } = await supabaseClient
        .from('follow_ups')
        .select('status, due_date, notes');

      if (error) return { success: false, error: error.message };

      const all = data || [];
      const stats: FollowUpStats = {
        total: all.length,
        today: all.filter((f) => f.due_date === todayStr && f.status !== 'Completed' && f.status !== 'Cancelled').length,
        upcoming: all.filter((f) => f.due_date > todayStr && f.status !== 'Completed' && f.status !== 'Cancelled').length,
        overdue: all.filter((f) => f.due_date < todayStr && f.status !== 'Completed' && f.status !== 'Cancelled').length,
        completed: all.filter((f) => f.status === 'Completed').length,
        rescheduled: all.filter((f) => f.notes && f.notes.includes('[Rescheduled')).length,
        missedCalls: all.filter((f) => f.notes && (f.notes.includes('No Answer') || f.notes.includes('Busy') || f.notes.includes('Voicemail'))).length,
      };

      return { success: true, data: stats };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch follow-up stats';
      return { success: false, error: message };
    }
  }

  static async getAll(
    filter?: FollowUpFilter,
    sort: FollowUpSort = { field: 'due_date', order: 'asc' },
    page: number = 1,
    pageSize: number = 10
  ): Promise<ApiResponse<{ data: FollowUpWithPatient[]; pagination: PaginationState }>> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];

      let query = supabaseClient
        .from('follow_ups')
        .select('*, patient:patients(*), appointment:appointments(*)', { count: 'exact' });

      // Filtering
      if (filter?.status && filter.status !== 'All') {
        if (filter.status === 'Overdue') {
          query = query.lt('due_date', todayStr).neq('status', 'Completed').neq('status', 'Cancelled');
        } else if (filter.status === 'Due Today') {
          query = query.eq('due_date', todayStr).neq('status', 'Completed').neq('status', 'Cancelled');
        } else if (filter.status === 'Upcoming') {
          query = query.gt('due_date', todayStr).neq('status', 'Completed').neq('status', 'Cancelled');
        } else {
          query = query.eq('status', filter.status);
        }
      }

      if (filter?.priority && filter.priority !== 'All') {
        query = query.eq('priority', filter.priority);
      }

      if (filter?.datePreset) {
        if (filter.datePreset === 'today') {
          query = query.eq('due_date', todayStr);
        } else if (filter.datePreset === 'tomorrow') {
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          query = query.eq('due_date', tomorrow.toISOString().split('T')[0]);
        } else if (filter.datePreset === 'overdue') {
          query = query.lt('due_date', todayStr).neq('status', 'Completed');
        } else if (filter.datePreset === 'upcoming') {
          query = query.gt('due_date', todayStr).neq('status', 'Completed');
        }
      }

      if (filter?.search && filter.search.trim().length > 0) {
        const q = filter.search.trim();
        query = query.or(`title.ilike.%${q}%,notes.ilike.%${q}%`);
      }

      // Sorting
      query = query.order(sort.field, { ascending: sort.order === 'asc' });

      // Pagination
      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;
      query = query.range(from, to);

      const { data, count, error } = await query;
      if (error) return { success: false, error: error.message };

      const formatted: FollowUpWithPatient[] = (data || []).map((item) => {
        const p = item.patient;
        const apt = item.appointment;
        return {
          ...item,
          patient_name: p?.full_name || apt?.patient_name || 'Valued Patient',
          patient_phone: p?.phone || apt?.phone || 'N/A',
          patient_email: p?.email || apt?.email || 'N/A',
          treatment: apt?.treatment || 'Post-treatment Care',
        };
      });

      const totalCount = count || 0;
      const totalPages = Math.ceil(totalCount / pageSize) || 1;

      return {
        success: true,
        data: {
          data: formatted,
          pagination: { page, pageSize, totalCount, totalPages },
        },
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch follow-ups';
      return { success: false, error: message };
    }
  }

  static async logCallOutcome(
    id: string,
    callData: CallSummaryFormData
  ): Promise<ApiResponse<FollowUp>> {
    try {
      const { data: existing } = await supabaseClient.from('follow_ups').select('*').eq('id', id).single();
      const prevNotes = existing?.notes || '';
      const callLog = `[Call on ${new Date().toLocaleDateString()} - Outcome: ${callData.outcome}]: ${callData.notes}`;
      const newNotes = prevNotes ? `${prevNotes}\n${callLog}` : callLog;

      const isCompleted = callData.outcome === 'Patient Answered';
      const updatedStatus = isCompleted ? 'Completed' : 'Pending';

      const { data, error } = await supabaseClient
        .from('follow_ups')
        .update({
          notes: newNotes,
          status: updatedStatus,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };

      // Schedule next follow-up if requested
      if (callData.schedule_next && callData.next_due_date && existing) {
        await supabaseClient.from('follow_ups').insert({
          patient_id: existing.patient_id,
          appointment_id: existing.appointment_id,
          title: callData.next_title || `Follow-up: ${callData.outcome}`,
          due_date: callData.next_due_date,
          priority: callData.next_priority || 'Medium',
          notes: callData.next_notes || `Continued follow-up after call (${callData.outcome})`,
          status: 'Pending',
        });
      }

      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to log call outcome';
      return { success: false, error: message };
    }
  }

  static async reschedule(id: string, due_date: string, reason: string): Promise<ApiResponse<FollowUp>> {
    try {
      const { data: existing } = await supabaseClient.from('follow_ups').select('notes').eq('id', id).single();
      const prevNotes = existing?.notes || '';
      const rescheduleNote = `[Rescheduled on ${new Date().toLocaleDateString()}: ${reason}]`;
      const newNotes = prevNotes ? `${prevNotes}\n${rescheduleNote}` : rescheduleNote;

      const { data, error } = await supabaseClient
        .from('follow_ups')
        .update({
          due_date,
          notes: newNotes,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to reschedule follow-up';
      return { success: false, error: message };
    }
  }

  static async updateStatus(id: string, status: FollowUp['status']): Promise<ApiResponse<FollowUp>> {
    try {
      const { data, error } = await supabaseClient
        .from('follow_ups')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update follow-up status';
      return { success: false, error: message };
    }
  }

  static async create(followUp: FollowUpInsert): Promise<ApiResponse<FollowUp>> {
    try {
      const { data, error } = await supabaseClient.from('follow_ups').insert(followUp).select().single();
      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create follow-up';
      return { success: false, error: message };
    }
  }

  static async update(id: string, followUp: FollowUpUpdate): Promise<ApiResponse<FollowUp>> {
    try {
      const { data, error } = await supabaseClient
        .from('follow_ups')
        .update({ ...followUp, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update follow-up';
      return { success: false, error: message };
    }
  }

  static async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.from('follow_ups').delete().eq('id', id);
      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete follow-up';
      return { success: false, error: message };
    }
  }

  static async bulkUpdateStatus(ids: string[], status: FollowUp['status']): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.from('follow_ups').update({ status, updated_at: new Date().toISOString() }).in('id', ids);
      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Bulk status update failed';
      return { success: false, error: message };
    }
  }

  static async bulkDelete(ids: string[]): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.from('follow_ups').delete().in('id', ids);
      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Bulk delete failed';
      return { success: false, error: message };
    }
  }

  static exportCSV(followUps: FollowUpWithPatient[]) {
    const headers = ['ID', 'Patient Name', 'Phone', 'Treatment', 'Title', 'Due Date', 'Priority', 'Status', 'Notes'];
    const rows = followUps.map((f) => [
      f.id,
      `"${(f.patient_name || '').replace(/"/g, '""')}"`,
      `"${f.patient_phone || ''}"`,
      `"${(f.treatment || '').replace(/"/g, '""')}"`,
      `"${f.title.replace(/"/g, '""')}"`,
      f.due_date,
      f.priority,
      f.status,
      `"${(f.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `elite_dental_follow_ups_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
