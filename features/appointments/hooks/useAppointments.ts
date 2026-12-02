'use client';

import { useState, useEffect, useCallback } from 'react';
import { AppointmentService } from '../services/appointment.service';
import {
  Appointment,
  AppointmentFilter,
  AppointmentSort,
  AppointmentStats,
  PaginationState,
} from '../types';
import { useRealtimeSubscription } from '@/features/shared/hooks/useRealtime';

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState<AppointmentStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter State
  const [filter, setFilter] = useState<AppointmentFilter>({
    search: '',
    status: 'All',
    datePreset: 'all',
    treatment: 'All',
    doctor: 'All',
  });

  // Sort State
  const [sort, setSort] = useState<AppointmentSort>({
    field: 'appointment_date',
    order: 'desc',
  });

  // Pagination State
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 1,
  });

  // Multi-select Bulk Actions State
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Active Selected Item for Drawer/Modals
  const [activeAppointment, setActiveAppointment] = useState<Appointment | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [editModalOpen, setEditModalOpen] = useState<boolean>(false);
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState<boolean>(false);
  const [completeModalOpen, setCompleteModalOpen] = useState<boolean>(false);

  // Toast Banner Message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const fetchAppointments = useCallback(async () => {
    setIsLoading(true);
    try {
      const [res, statsRes] = await Promise.all([
        AppointmentService.getAll(filter, sort, pagination.page, pagination.pageSize),
        AppointmentService.getStats(),
      ]);

      if (res.success && res.data) {
        setAppointments(res.data.data);
        setPagination(res.data.pagination);
        setError(null);
      } else {
        setError(res.error || 'Failed to load appointments');
      }

      if (statsRes.success && statsRes.data) {
        setStats(statsRes.data);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error fetching appointments';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [filter, sort, pagination.page, pagination.pageSize]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  // Realtime Subscription to Supabase `appointments` table
  useRealtimeSubscription('appointments', () => {
    fetchAppointments();
  });

  // Checkbox Selection Handlers
  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === appointments.length && appointments.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(appointments.map((a) => a.id));
    }
  };

  // Status Action Handlers
  const handleUpdateStatus = async (id: string, newStatus: Appointment['status']) => {
    const res = await AppointmentService.updateStatus(id, newStatus);
    if (res.success) {
      showToast(`Appointment status updated to ${newStatus}`);
      fetchAppointments();
      if (activeAppointment?.id === id && res.data) {
        setActiveAppointment(res.data);
      }
    }
    return res;
  };

  const handleBulkUpdateStatus = async (status: Appointment['status']) => {
    if (selectedIds.length === 0) return;
    const res = await AppointmentService.bulkUpdateStatus(selectedIds, status);
    if (res.success) {
      showToast(`Updated ${selectedIds.length} appointments to ${status}`);
      setSelectedIds([]);
      fetchAppointments();
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    const res = await AppointmentService.bulkDelete(selectedIds);
    if (res.success) {
      showToast(`Deleted ${selectedIds.length} appointments`);
      setSelectedIds([]);
      fetchAppointments();
    }
  };

  const handleExportCSV = () => {
    const targetAppointments =
      selectedIds.length > 0
        ? appointments.filter((a) => selectedIds.includes(a.id))
        : appointments;
    AppointmentService.exportCSV(targetAppointments);
    showToast(`Exported ${targetAppointments.length} appointments to CSV`);
  };

  const openDrawer = (apt: Appointment) => {
    setActiveAppointment(apt);
    setDrawerOpen(true);
  };

  const openEditModal = (apt: Appointment) => {
    setActiveAppointment(apt);
    setEditModalOpen(true);
  };

  const openRescheduleModal = (apt: Appointment) => {
    setActiveAppointment(apt);
    setRescheduleModalOpen(true);
  };

  const openCompleteModal = (apt: Appointment) => {
    setActiveAppointment(apt);
    setCompleteModalOpen(true);
  };

  return {
    appointments,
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
    activeAppointment,
    setActiveAppointment,
    drawerOpen,
    setDrawerOpen,
    editModalOpen,
    setEditModalOpen,
    rescheduleModalOpen,
    setRescheduleModalOpen,
    completeModalOpen,
    setCompleteModalOpen,
    toastMessage,
    showToast,
    refresh: fetchAppointments,
    handleUpdateStatus,
    handleBulkUpdateStatus,
    handleBulkDelete,
    handleExportCSV,
    openDrawer,
    openEditModal,
    openRescheduleModal,
    openCompleteModal,
  };
}
