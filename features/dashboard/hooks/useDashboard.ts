'use client';

import { useState, useEffect, useCallback } from 'react';
import { DashboardService } from '../services/dashboard.service';
import {
  DashboardState,
  DateFilterOption,
  StatusFilterOption,
  SearchResultItem,
} from '../types';
import { useRealtimeSubscription } from '@/features/shared/hooks/useRealtime';

export function useDashboard() {
  const [state, setState] = useState<DashboardState>({
    summary: null,
    todaysAppointments: [],
    followUps: { today: [], overdue: [], upcoming: [], completed: [] },
    recentPatients: [],
    activities: [],
    notifications: [],
    isLoading: true,
    error: null,
  });

  const [dateFilter, setDateFilter] = useState<DateFilterOption>('today');
  const [statusFilter, setStatusFilter] = useState<StatusFilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const fetchAllData = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }));
    try {
      const [summaryRes, aptsRes, followUpsRes, patientsRes, activityRes, notifRes] =
        await Promise.all([
          DashboardService.getSummary(),
          DashboardService.getTodaysAppointments(dateFilter, statusFilter),
          DashboardService.getFollowUpsOverview(),
          DashboardService.getRecentPatients(),
          DashboardService.getActivityTimeline(),
          DashboardService.getNotifications(),
        ]);

      setState({
        summary: summaryRes.data || null,
        todaysAppointments: aptsRes.data || [],
        followUps: followUpsRes.data || { today: [], overdue: [], upcoming: [], completed: [] },
        recentPatients: patientsRes.data || [],
        activities: activityRes.data || [],
        notifications: notifRes.data || [],
        isLoading: false,
        error: summaryRes.error || null,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error loading dashboard';
      setState((prev) => ({ ...prev, isLoading: false, error: message }));
    }
  }, [dateFilter, statusFilter]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // Handle live search
  useEffect(() => {
    if (!searchQuery || searchQuery.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      const res = await DashboardService.searchAll(searchQuery);
      setSearchResults(res.data || []);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Realtime Subscriptions to Supabase
  useRealtimeSubscription('appointments', () => fetchAllData());
  useRealtimeSubscription('patients', () => fetchAllData());
  useRealtimeSubscription('follow_ups', () => fetchAllData());
  useRealtimeSubscription('clinic_settings', () => fetchAllData());

  return {
    ...state,
    dateFilter,
    setDateFilter,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    refresh: fetchAllData,
  };
}
