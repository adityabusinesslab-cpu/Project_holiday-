export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'admin' | 'doctor' | 'receptionist';
export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Rejected';
export type PatientStatus = 'Active' | 'Inactive' | 'Archived';
export type FollowUpStatus = 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
export type FollowUpPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type Database = {
  public: {
    Tables: {
      appointments: {
        Row: {
          id: string;
          patient_name: string;
          phone: string;
          email: string;
          age: string | null;
          gender: string | null;
          treatment: string;
          preferred_doctor: string | null;
          appointment_date: string;
          appointment_time: string;
          reason_for_visit: string | null;
          additional_notes: string | null;
          status: AppointmentStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          patient_name: string;
          phone: string;
          email: string;
          age?: string | null;
          gender?: string | null;
          treatment: string;
          preferred_doctor?: string | null;
          appointment_date: string;
          appointment_time: string;
          reason_for_visit?: string | null;
          additional_notes?: string | null;
          status?: AppointmentStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          patient_name?: string;
          phone?: string;
          email?: string;
          age?: string | null;
          gender?: string | null;
          treatment?: string;
          preferred_doctor?: string | null;
          appointment_date?: string;
          appointment_time?: string;
          reason_for_visit?: string | null;
          additional_notes?: string | null;
          status?: AppointmentStatus;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          phone: string | null;
          email: string;
          subject: string | null;
          message: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone?: string | null;
          email: string;
          subject?: string | null;
          message: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          phone?: string | null;
          email?: string;
          subject?: string | null;
          message?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          role: UserRole;
          avatar_url: string | null;
          phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          role?: UserRole;
          avatar_url?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          role?: UserRole;
          avatar_url?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      patients: {
        Row: {
          id: string;
          patient_code: string | null;
          full_name: string;
          email: string;
          phone: string;
          age: number | null;
          gender: string | null;
          blood_group: string | null;
          address: string | null;
          medical_history: string | null;
          status: PatientStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          patient_code?: string | null;
          full_name: string;
          email: string;
          phone: string;
          age?: number | null;
          gender?: string | null;
          blood_group?: string | null;
          address?: string | null;
          medical_history?: string | null;
          status?: PatientStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          patient_code?: string | null;
          full_name?: string;
          email?: string;
          phone?: string;
          age?: number | null;
          gender?: string | null;
          blood_group?: string | null;
          address?: string | null;
          medical_history?: string | null;
          status?: PatientStatus;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      follow_ups: {
        Row: {
          id: string;
          patient_id: string;
          appointment_id: string | null;
          doctor_id: string | null;
          title: string;
          notes: string | null;
          due_date: string;
          status: FollowUpStatus;
          priority: FollowUpPriority;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          patient_id: string;
          appointment_id?: string | null;
          doctor_id?: string | null;
          title: string;
          notes?: string | null;
          due_date: string;
          status?: FollowUpStatus;
          priority?: FollowUpPriority;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          patient_id?: string;
          appointment_id?: string | null;
          doctor_id?: string | null;
          title?: string;
          notes?: string | null;
          due_date?: string;
          status?: FollowUpStatus;
          priority?: FollowUpPriority;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "follow_ups_patient_id_fkey";
            columns: ["patient_id"];
            isOneToOne: false;
            referencedRelation: "patients";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "follow_ups_appointment_id_fkey";
            columns: ["appointment_id"];
            isOneToOne: false;
            referencedRelation: "appointments";
            referencedColumns: ["id"];
          }
        ];
      };
      clinic_settings: {
        Row: {
          id: string;
          setting_key: string;
          setting_value: Json;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          setting_key: string;
          setting_value: Json;
          updated_by?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          setting_key?: string;
          setting_value?: Json;
          updated_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  errors?: Record<string, string>;
}
