import { Database } from '@/types/database.types';

export type Patient = Database['public']['Tables']['patients']['Row'];
export type PatientInsert = Database['public']['Tables']['patients']['Insert'];
export type PatientUpdate = Database['public']['Tables']['patients']['Update'];

export interface PatientFilter {
  search?: string;
  status?: Patient['status'] | 'All';
}

export interface PatientState {
  patients: Patient[];
  isLoading: boolean;
  error: string | null;
}
