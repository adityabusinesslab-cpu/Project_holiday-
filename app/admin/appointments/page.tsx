'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppointments } from '@/features/appointments/hooks/useAppointments';
import { AppointmentStatsHeader } from '@/features/appointments/components/AppointmentStatsHeader';
import { AppointmentFilterBar } from '@/features/appointments/components/AppointmentFilterBar';
import { BulkActionsBar } from '@/features/appointments/components/BulkActionsBar';
import { AppointmentTable } from '@/components/admin/AppointmentTable';
import { AppointmentDetailDrawer } from '@/features/appointments/components/AppointmentDetailDrawer';
import { EditAppointmentModal } from '@/features/appointments/components/EditAppointmentModal';
import { RescheduleModal } from '@/features/appointments/components/RescheduleModal';
import { CompleteAppointmentModal } from '@/features/appointments/components/CompleteAppointmentModal';
import { ErrorState } from '@/components/admin/ErrorState';
import { AppointmentService } from '@/features/appointments/services/appointment.service';
import { CalendarDays, CheckCircle2, AlertCircle } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function AdminAppointmentsPage() {
  const {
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
    refresh,
    handleUpdateStatus,
    handleBulkUpdateStatus,
    handleBulkDelete,
    handleExportCSV,
    openDrawer,
    openEditModal,
    openRescheduleModal,
    openCompleteModal,
  } = useAppointments();

  const handleDeleteOne = async (id: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      const res = await AppointmentService.delete(id);
      if (res.success) {
        showToast('Appointment deleted');
        refresh();
      }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 select-none"
    >
      {/* Toast Notification Alert Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 right-6 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl border border-slate-800 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Appointment Management</h1>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            View, filter, edit, reschedule, and manage clinical bookings.
          </p>
        </div>
      </motion.div>

      {/* Error State Banner */}
      {error && <ErrorState message={error} onRetry={refresh} />}

      {/* Summary Statistics Header */}
      <motion.div variants={itemVariants}>
        <AppointmentStatsHeader stats={stats} isLoading={isLoading} />
      </motion.div>

      {/* Filter Bar */}
      <motion.div variants={itemVariants}>
        <AppointmentFilterBar
          filter={filter}
          onFilterChange={setFilter}
          sort={sort}
          onSortChange={setSort}
        />
      </motion.div>

      {/* Appointment Data Table */}
      <motion.div variants={itemVariants}>
        <AppointmentTable
          appointments={appointments}
          selectedIds={selectedIds}
          onToggleSelectAll={toggleSelectAll}
          onToggleSelectOne={toggleSelectOne}
          onStatusChange={handleUpdateStatus}
          onViewDetails={openDrawer}
          onEdit={openEditModal}
          onReschedule={openRescheduleModal}
          onComplete={openCompleteModal}
          onDelete={handleDeleteOne}
          pagination={pagination}
          onPageChange={(page) => setPagination((prev) => ({ ...prev, page }))}
        />
      </motion.div>

      {/* Floating Bulk Actions Bar */}
      <BulkActionsBar
        selectedCount={selectedIds.length}
        onBulkConfirm={() => handleBulkUpdateStatus('Confirmed')}
        onBulkCancel={() => handleBulkUpdateStatus('Cancelled')}
        onBulkDelete={handleBulkDelete}
        onExportCSV={handleExportCSV}
        onClearSelection={toggleSelectAll}
      />

      {/* Side-over Detail Drawer */}
      <AppointmentDetailDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        appointment={activeAppointment}
        onRefresh={refresh}
        onEdit={openEditModal}
        onReschedule={openRescheduleModal}
        onComplete={openCompleteModal}
      />

      {/* Edit Appointment Modal */}
      <EditAppointmentModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        appointment={activeAppointment}
        onSuccess={() => {
          showToast('Appointment updated successfully');
          refresh();
        }}
      />

      {/* Reschedule Modal */}
      <RescheduleModal
        isOpen={rescheduleModalOpen}
        onClose={() => setRescheduleModalOpen(false)}
        appointment={activeAppointment}
        onSuccess={() => {
          showToast('Appointment rescheduled');
          refresh();
        }}
      />

      {/* Complete Appointment & Follow-up Prompt Modal */}
      <CompleteAppointmentModal
        isOpen={completeModalOpen}
        onClose={() => setCompleteModalOpen(false)}
        appointment={activeAppointment}
        onSuccess={() => {
          showToast('Appointment completed');
          refresh();
        }}
      />
    </motion.div>
  );
}
