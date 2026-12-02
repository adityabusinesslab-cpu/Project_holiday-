'use client';

import React from 'react';
import { useRealtimeContext } from '@/features/shared/hooks/useRealtime';

export const SyncedIndicator: React.FC = () => {
  const { status, lastSyncedAt } = useRealtimeContext();

  const statusConfig = {
    connected: {
      label: 'Live Synced',
      bgColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      dotColor: 'bg-emerald-500 animate-pulse',
    },
    synced: {
      label: 'Updated Just Now',
      bgColor: 'bg-blue-50 text-blue-700 border-blue-200',
      dotColor: 'bg-blue-500 animate-ping',
    },
    reconnecting: {
      label: 'Reconnecting...',
      bgColor: 'bg-amber-50 text-amber-700 border-amber-200',
      dotColor: 'bg-amber-500 animate-bounce',
    },
    disconnected: {
      label: 'Offline',
      bgColor: 'bg-slate-100 text-slate-600 border-slate-200',
      dotColor: 'bg-slate-400',
    },
  };

  const current = statusConfig[status] || statusConfig.disconnected;

  return (
    <div
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium border ${current.bgColor} transition-all duration-300`}
      title={lastSyncedAt ? `Last synced at ${lastSyncedAt.toLocaleTimeString()}` : 'Realtime sync state'}
    >
      <span className={`w-2 h-2 rounded-full ${current.dotColor}`} />
      <span>{current.label}</span>
    </div>
  );
};
