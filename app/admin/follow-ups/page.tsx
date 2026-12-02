'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFollowUps } from '@/features/followups/hooks/useFollowups';
import { FollowUpStatsHeader } from '@/features/followups/components/FollowUpStatsHeader';
import { SmartRemindersBanner } from '@/features/followups/components/SmartRemindersBanner';
import { FollowUpFilterBar } from '@/features/followups/components/FollowUpFilterBar';
import { FollowUpTable } from '@/features/followups/components/FollowUpTable';
import { FollowUpDetailDrawer } from '@/features/followups/components/FollowUpDetailDrawer';
import { CallSummaryModal } from '@/features/followups/components/CallSummaryModal';
import { ScheduleFollowUpModal } from '@/features/followups/components/ScheduleFollowUpModal';
import { RescheduleFollowUpModal } from '@/features/followups/components/RescheduleFollowUpModal';
import { BulkActionsBar } from '@/features/appointments/components/BulkActionsBar';
import { ErrorState } from '@/components/admin/ErrorState';
import { FollowUpService } from '@/features/followups/services/followup.service';
import { Plus, CheckCircle2 } from 'lucide-react';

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

export default function AdminFollowUpsPage() {
  const {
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
    refresh,
    handleUpdateStatus,
    handleBulkUpdateStatus,
    handleBulkDelete,
    handleExportCSV,
    initiateCall,
    initiateWhatsApp,
    openDrawer,
    openRescheduleModal,
  } = useFollowUps();

  const handleDeleteOne = async (id: string) => {
    if (confirm('Are you sure you want to delete this follow-up reminder?')) {
      const res = await FollowUpService.delete(id);
      if (res.success) {
        showToast('Follow-up deleted');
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
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Smart Follow-up Management</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-700 border border-sky-200">
              Auto-Reminder Engine
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Track post-treatment care, log call outcomes, and automate patient checkups.
          </p>
        </div>

        <button
          onClick={() => setScheduleModalOpen(true)}
          className="px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Follow-up</span>
        </button>
      </motion.div>

      {/* Error State */}
      {error && <ErrorState message={error} onRetry={refresh} />}

      {/* Smart Reminders Banner */}
      <motion.div variants={itemVariants}>
        <SmartRemindersBanner
          followUps={followUps}
          onCall={initiateCall}
          onView={openDrawer}
        />
      </motion.div>

      {/* Summary Statistics Header */}
      <motion.div variants={itemVariants}>
        <FollowUpStatsHeader stats={stats} isLoading={isLoading} />
      </motion.div>

      {/* Filter Bar */}
      <motion.div variants={itemVariants}>
        <FollowUpFilterBar
          filter={filter}
          onFilterChange={setFilter}
          sort={sort}
          onSortChange={setSort}
        />
      </motion.div>

      {/* Follow-up Table */}
      <motion.div variants={itemVariants}>
        <FollowUpTable
          followUps={followUps}
          selectedIds={selectedIds}
          onToggleSelectAll={toggleSelectAll}
          onToggleSelectOne={toggleSelectOne}
          onStatusChange={handleUpdateStatus}
          onCall={initiateCall}
          onWhatsApp={initiateWhatsApp}
          onViewDetails={openDrawer}
          onReschedule={openRescheduleModal}
          onDelete={handleDeleteOne}
          pagination={pagination}
          onPageChange={(page) => setPagination((prev) => ({ ...prev, page }))}
        />
      </motion.div>

      {/* Floating Bulk Actions Bar */}
      <BulkActionsBar
        selectedCount={selectedIds.length}
        onBulkConfirm={() => handleBulkUpdateStatus('Completed')}
        onBulkCancel={() => handleBulkUpdateStatus('Cancelled')}
        onBulkDelete={handleBulkDelete}
        onExportCSV={handleExportCSV}
        onClearSelection={toggleSelectAll}
      />

      {/* Detail Slide-over Drawer */}
      <FollowUpDetailDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        followUp={activeFollowUp}
        onRefresh={refresh}
        onCall={initiateCall}
        onWhatsApp={initiateWhatsApp}
        onReschedule={openRescheduleModal}
      />

      {/* Call Summary Modal */}
      <CallSummaryModal
        isOpen={callModalOpen}
        onClose={() => setCallModalOpen(false)}
        followUp={activeFollowUp}
        onSuccess={() => {
          showToast('Call outcome recorded');
          refresh();
        }}
      />

      {/* Schedule Follow-up Modal */}
      <ScheduleFollowUpModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        onSuccess={() => {
          showToast('New follow-up scheduled');
          refresh();
        }}
      />

      {/* Reschedule Follow-up Modal */}
      <RescheduleFollowUpModal
        isOpen={rescheduleModalOpen}
        onClose={() => setRescheduleModalOpen(false)}
        followUp={activeFollowUp}
        onSuccess={() => {
          showToast('Follow-up rescheduled');
          refresh();
        }}
      />
    </motion.div>
  );
}
