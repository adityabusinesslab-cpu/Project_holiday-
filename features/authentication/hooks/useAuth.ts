'use client';

import { useState, useEffect } from 'react';
import { supabaseClient } from '@/lib/supabase/client';
import { AdminUser, AuthState } from '../types';

export function useAuth(): AuthState & { logout: () => Promise<void> } {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    async function checkSession() {
      try {
        const { data: { user } } = await supabaseClient.auth.getUser();
        if (user) {
          const { data: profile } = await supabaseClient
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

          const adminUser: AdminUser = {
            id: user.id,
            email: user.email || '',
            full_name: profile?.full_name || 'Dr. Administrator',
            role: (profile?.role as AdminUser['role']) || 'admin',
            avatar_url: profile?.avatar_url,
          };
          setState({ user: adminUser, isLoading: false, error: null });
        } else {
          setState({ user: null, isLoading: false, error: null });
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Session verification failed';
        setState({ user: null, isLoading: false, error: message });
      }
    }

    checkSession();
  }, []);

  const logout = async () => {
    await supabaseClient.auth.signOut();
    setState({ user: null, isLoading: false, error: null });
  };

  return { ...state, logout };
}
