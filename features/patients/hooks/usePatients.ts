'use client';

import { useState, useEffect, useCallback } from 'react';
import { PatientService } from '../services/patient.service';
import { PatientFilter, PatientState } from '../types';
import { useRealtimeSubscription } from '@/features/shared/hooks/useRealtime';

export function usePatients(initialFilter?: PatientFilter) {
  const [state, setState] = useState<PatientState>({
    patients: [],
    isLoading: true,
    error: null,
  });

  const [filter, setFilter] = useState<PatientFilter | undefined>(initialFilter);

  const fetchPatients = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }));
    const res = await PatientService.getAll(filter);
    if (res.success && res.data) {
      setState({ patients: res.data, isLoading: false, error: null });
    } else {
      setState({ patients: [], isLoading: false, error: res.error || 'Failed to load patients' });
    }
  }, [filter]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  useRealtimeSubscription('patients', () => fetchPatients());

  return {
    ...state,
    filter,
    setFilter,
    refresh: fetchPatients,
  };
}
