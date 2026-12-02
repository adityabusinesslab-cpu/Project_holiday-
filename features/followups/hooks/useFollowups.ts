'use client';

import { useState, useEffect, useCallback } from 'react';
import { FollowUpService } from '../services/followup.service';
import {
  FollowUpWithPatient,
  FollowUpFilter,
  FollowUpSort,
  FollowUpStats,
  PaginationState,
} from '../types';
import { useRealtimeSubscription } from '@/features/shared/hooks/useRealtime';

export function useFollowUps() {
  const [followUps, setFollowUps] = useState<FollowUpWithPatient[]>([]);
  const [stats, setStats] = useState<FollowUpStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter State
  const [filter, setFilter] = useState<FollowUpFilter>({
    search: '',
    status: 'All',
    priority: 'All',
    datePreset: 'all',
  });

  // Sort State
  const [sort, setSort] = useState<FollowUpSort>({
    field: 'due_date',
    order: 'asc',
  });

  // Pagination State
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 1,
  });

  // Multi-select State
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Active Item for Drawer and Modals
  const [activeFollowUp, setActiveFollowUp] = useState<FollowUpWithPatient | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [callModalOpen, setCallModalOpen] = useState<boolean>(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState<boolean>(false);
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState<boolean>(false);

  // Toast Notification Message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const fetchFollowUps = useCallback(async () => {
    setIsLoading(true);
    try {
      const [res, statsRes] = await Promise.all([
        FollowUpService.getAll(filter, sort, pagination.page, pagination.pageSize),
        FollowUpService.getStats(),
      ]);

      if (res.success && res.data) {
        setFollowUps(res.data.data);
        setPagination(res.data.pagination);
        setError(null);
      } else {
        setError(res.error || 'Failed to load follow-ups');
      }

      if (statsRes.success && statsRes.data) {
        setStats(statsRes.data);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error fetching follow-ups';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [filter, sort, pagination.page, pagination.pageSize]);

  useEffect(() => {
    fetchFollowUps();
  }, [fetchFollowUps]);

  // Supabase Realtime Subscription to `follow_ups` table
  useRealtimeSubscription('follow_ups', () => {
    fetchFollowUps();
  });

  // Selection Handlers
  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === followUps.length && followUps.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(followUps.map((f) => f.id));
    }
  };

  // Action Handlers
  const handleUpdateStatus = async (id: string, newStatus: FollowUpWithPatient['status']) => {
    const res = await FollowUpService.updateStatus(id, newStatus);
    if (res.success) {
      showToast(`Follow-up status updated to ${newStatus}`);
      fetchFollowUps();
    }
    return res;
  };

  const handleBulkUpdateStatus = async (status: FollowUpWithPatient['status']) => {
    if (selectedIds.length === 0) return;
    const res = await FollowUpService.bulkUpdateStatus(selectedIds, status);
    if (res.success) {
      showToast(`Updated ${selectedIds.length} follow-ups to ${status}`);
      setSelectedIds([]);
      fetchFollowUps();
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    const res = await FollowUpService.bulkDelete(selectedIds);
    if (res.success) {
      showToast(`Deleted ${selectedIds.length} follow-ups`);
      setSelectedIds([]);
      fetchFollowUps();
    }
  };

  const handleExportCSV = () => {
    const target =
      selectedIds.length > 0
        ? followUps.filter((f) => selectedIds.includes(f.id))
        : followUps;
    FollowUpService.exportCSV(target);
    showToast(`Exported ${target.length} follow-ups to CSV`);
  };

  // Trigger Phone Call Dialer & Open Call Summary Modal
  const initiateCall = (followUp: FollowUpWithPatient) => {
    const phone = followUp.patient_phone || '';
    if (phone) {
      window.location.href = `tel:${phone}`;
    }
    setActiveFollowUp(followUp);
    setCallModalOpen(true);
  };

  // Trigger WhatsApp Chat
  const initiateWhatsApp = (followUp: FollowUpWithPatient) => {
    const rawPhone = (followUp.patient_phone || '').replace(/[^\d+]/g, '');
    const message = encodeURIComponent(
      `Hello ${followUp.patient_name || 'Valued Patient'}, this is Élite Dental Atelier. We are following up regarding your post-treatment care: "${followUp.title}". Please let us know how you are feeling or if you'd like to adjust your appointment!`
    );
    window.open(`https://wa.me/${rawPhone}?text=${message}`, '_blank');
    showToast(`Opening WhatsApp chat with ${followUp.patient_name}`);
  };

  const openDrawer = (followUp: FollowUpWithPatient) => {
    setActiveFollowUp(followUp);
    setDrawerOpen(true);
  };

  const openRescheduleModal = (followUp: FollowUpWithPatient) => {
    setActiveFollowUp(followUp);
    setRescheduleModalOpen(true);
  };

  return {
    followUps,
    stats,
    isLoading,
    error,
    pagination,
    setPagination,
    filter,
    setFilter,
    sort,
    setSort,
    selectedIds,
    toggleSelectOne,
    toggleSelectAll,
    activeFollowUp,
    setActiveFollowUp,
    drawerOpen,
    setDrawerOpen,
    callModalOpen,
    setCallModalOpen,
    scheduleModalOpen,
    setScheduleModalOpen,
    rescheduleModalOpen,
    setRescheduleModalOpen,
    toastMessage,
    showToast,
    refresh: fetchFollowUps,
    handleUpdateStatus,
    handleBulkUpdateStatus,
    handleBulkDelete,
    handleExportCSV,
    initiateCall,
    initiateWhatsApp,
    openDrawer,
    openRescheduleModal,
  };
}
