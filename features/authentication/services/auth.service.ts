import { supabaseClient } from '@/lib/supabase/client';
import { LoginFormData, ForgotPasswordFormData } from '../validation/auth.schema';
import { ApiResponse } from '@/types/database.types';
import { AdminUser } from '../types';

export class AuthService {
  static async login(credentials: LoginFormData): Promise<ApiResponse<{ user: AdminUser }>> {
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      });

      if (error) {
        // Return friendly error message without exposing internal stack traces
        const userFriendlyMessage =
          error.message === 'Invalid login credentials'
            ? 'Invalid email address or password. Please verify your credentials.'
            : error.message;
        return { success: false, error: userFriendlyMessage };
      }

      if (!data.user) {
        return { success: false, error: 'Unable to establish user session.' };
      }

      // Fetch user profile
      const { data: profile } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .maybeSingle();

      const adminUser: AdminUser = {
        id: data.user.id,
        email: data.user.email || credentials.email,
        full_name: profile?.full_name || 'Dr. Administrator',
        role: (profile?.role as AdminUser['role']) || 'admin',
        avatar_url: profile?.avatar_url,
      };

      return { success: true, data: { user: adminUser } };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred during sign in.';
      return { success: false, error: message };
    }
  }

  static async resetPassword(data: ForgotPasswordFormData): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.auth.resetPasswordForEmail(data.email, {
        redirectTo: `${window.location.origin}/admin/login`,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      return { success: true, data: null, message: 'Password reset instructions have been sent to your email.' };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to request password reset.';
      return { success: false, error: message };
    }
  }

  static async logout(): Promise<ApiResponse<null>> {
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) return { success: false, error: error.message };
      return { success: true, data: null };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Sign out failed.';
      return { success: false, error: message };
    }
  }

  static async getCurrentUser(): Promise<ApiResponse<AdminUser | null>> {
    try {
      const { data: { user } } = await supabaseClient.auth.getUser();
      if (!user) return { success: true, data: null };

      const { data: profile } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      const adminUser: AdminUser = {
        id: user.id,
        email: user.email || '',
        full_name: profile?.full_name || 'Dr. Administrator',
        role: (profile?.role as AdminUser['role']) || 'admin',
        avatar_url: profile?.avatar_url,
      };

      return { success: true, data: adminUser };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to check authentication session.';
      return { success: false, error: message };
    }
  }
}
