'use client';

import { useEffect } from 'react';
import { useRealtimeContext, ConnectionStatus } from '../context/RealtimeContext';

export function useRealtimeSubscription(
  table: 'appointments' | 'patients' | 'follow_ups' | 'clinic_settings' | 'profiles',
  onUpdate: (payload: unknown) => void
) {
  const { subscribeToTable, status, lastSyncedAt } = useRealtimeContext();

  useEffect(() => {
    const unsubscribe = subscribeToTable(table, onUpdate);
    return () => unsubscribe();
  }, [table, onUpdate, subscribeToTable]);

  return { status, lastSyncedAt };
}

export { useRealtimeContext };
export type { ConnectionStatus };
