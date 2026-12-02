'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { supabaseClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { RealtimeChannel } from '@supabase/supabase-js';

export type ConnectionStatus = 'connected' | 'reconnecting' | 'disconnected' | 'synced';

interface RealtimeContextType {
  status: ConnectionStatus;
  lastSyncedAt: Date | null;
  subscribeToTable: (
    table: string,
    onPayload: (payload: unknown) => void
  ) => () => void;
}

const RealtimeContext = createContext<RealtimeContextType>({
  status: 'connected',
  lastSyncedAt: null,
  subscribeToTable: () => () => {},
});

export const RealtimeProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<ConnectionStatus>('connected');
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(new Date());

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setStatus(navigator.onLine ? 'connected' : 'disconnected');
    }

    const handleOnline = () => {
      setStatus('connected');
      setLastSyncedAt(new Date());
    };

    const handleOffline = () => {
      setStatus('disconnected');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const subscribeToTable = useCallback(
    (table: string, onPayload: (payload: unknown) => void) => {
      if (
        typeof window === 'undefined' ||
        typeof window.WebSocket === 'undefined' ||
        !isSupabaseConfigured()
      ) {
        return () => {};
      }

      const channelName = `admin_realtime_${table}_${Math.random().toString(36).substring(2, 7)}`;
      let channel: RealtimeChannel | null = null;

      try {
        channel = supabaseClient
          .channel(channelName)
          .on(
            'postgres_changes',
            { event: '*', schema: 'public', table },
            (payload) => {
              setLastSyncedAt(new Date());
              setStatus('synced');
              setTimeout(() => setStatus('connected'), 2000);
              onPayload(payload);
            }
          );

        channel.subscribe((subscribeStatus) => {
          if (subscribeStatus === 'SUBSCRIBED') {
            setStatus('connected');
          } else if (navigator.onLine) {
            setStatus('connected');
          } else {
            setStatus('disconnected');
          }
        });
      } catch (err) {
        console.warn(`[Realtime] WebSocket fallback for table ${table}:`, err);
        if (navigator.onLine) setStatus('connected');
      }

      return () => {
        if (channel) {
          try {
            supabaseClient.removeChannel(channel);
          } catch {
            // Safe cleanup
          }
        }
      };
    },
    []
  );

  return (
    <RealtimeContext.Provider value={{ status, lastSyncedAt, subscribeToTable }}>
      {children}
    </RealtimeContext.Provider>
  );
};

export const useRealtimeContext = () => useContext(RealtimeContext);
