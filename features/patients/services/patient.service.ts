import { supabaseClient } from '@/lib/supabase/client';
import { ApiResponse } from '@/types/database.types';
import { Patient, PatientInsert, PatientUpdate, PatientFilter } from '../types';

export class PatientService {
  static async getAll(filter?: PatientFilter): Promise<ApiResponse<Patient[]>> {
    try {
      let query = supabaseClient
        .from('patients')
        .select('*')
        .order('created_at', { ascending: false });

      if (filter?.status && filter.status !== 'All') {
        query = query.eq('status', filter.status);
      }

      if (filter?.search) {
        query = query.or(
          `full_name.ilike.%${filter.search}%,email.ilike.%${filter.search}%,phone.ilike.%${filter.search}%`
        );
      }

      const { data, error } = await query;
      if (error) return { success: false, error: error.message };
      return { success: true, data: data || [] };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch patients';
      return { success: false, error: message };
    }
  }

  static async create(patient: PatientInsert): Promise<ApiResponse<Patient>> {
    try {
      const { data, error } = await supabaseClient
        .from('patients')
        .insert(patient)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to create patient';
      return { success: false, error: message };
    }
  }

  static async update(id: string, patient: PatientUpdate): Promise<ApiResponse<Patient>> {
    try {
      const { data, error } = await supabaseClient
        .from('patients')
        .update({ ...patient, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) return { success: false, error: error.message };
      return { success: true, data };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to update patient';
      return { success: false, error: message };
    }
  }

  static async delete(id: string): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.from('patients').delete().eq('id', id);
      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to delete patient';
      return { success: false, error: message };
    }
  }
}
