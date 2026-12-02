'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useDashboard } from '@/features/dashboard/hooks/useDashboard';
import { DashboardCard } from '@/components/admin/DashboardCard';
import { SearchBar } from '@/components/admin/SearchBar';
import { FilterBar } from '@/features/dashboard/components/FilterBar';
import { TodayAppointmentsWidget } from '@/features/dashboard/components/TodayAppointmentsWidget';
import { FollowUpOverview } from '@/features/dashboard/components/FollowUpOverview';
import { RecentPatientsWidget } from '@/features/dashboard/components/RecentPatientsWidget';
import { ActivityTimeline } from '@/features/dashboard/components/ActivityTimeline';
import { QuickActionsGrid } from '@/features/dashboard/components/QuickActionsGrid';
import { ErrorState } from '@/components/admin/ErrorState';
import {
  CalendarDays,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Sparkles,
  CalendarCheck,
} from 'lucide-react';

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

export default function AdminDashboardPage() {
  const {
    summary,
    todaysAppointments,
    followUps,
    recentPatients,
    activities,
    isLoading,
    error,
    dateFilter,
    setDateFilter,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    refresh,
  } = useDashboard();

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Top Header & Search Bar */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Clinic Overview</h1>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Central real-time operational dashboard for Élite Dental Clinic.
          </p>
        </div>

        {/* Global Search Bar */}
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          results={searchResults}
          isSearching={isSearching}
          placeholder="Global search appointments, patients, phone..."
        />
      </motion.div>

      {/* Error State Banner if fetching fails */}
      {error && <ErrorState message={error} onRetry={refresh} />}

      {/* Filter Bar */}
      <motion.div variants={itemVariants}>
        <FilterBar
          dateFilter={dateFilter}
          onDateFilterChange={setDateFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />
      </motion.div>

      {/* Summary Statistics Cards Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard
          title="Today's Appointments"
          value={isLoading ? '--' : summary?.todaysAppointments ?? 0}
          change="Scheduled"
          changeType="positive"
          icon={CalendarDays}
          description="Appointments for today"
        />
        <DashboardCard
          title="Pending Review"
          value={isLoading ? '--' : summary?.pendingAppointments ?? 0}
          change="Requires Action"
          changeType="neutral"
          icon={Clock}
          description="Awaiting confirmation"
        />
        <DashboardCard
          title="Today's Follow-ups"
          value={isLoading ? '--' : summary?.todaysFollowUps ?? 0}
          change={summary?.overdueFollowUps ? `${summary.overdueFollowUps} Overdue` : 'On Track'}
          changeType={summary?.overdueFollowUps ? 'negative' : 'positive'}
          icon={AlertCircle}
          description="Treatment reminders due"
        />
        <DashboardCard
          title="Total Patients"
          value={isLoading ? '--' : summary?.totalPatients ?? 0}
          change={`${summary?.activePatients ?? 0} Active`}
          changeType="positive"
          icon={Users}
          description="Registered clinic records"
        />
      </motion.div>

      {/* Main Widgets Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Today's Appointments & Follow-up Overview */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div variants={itemVariants}>
            <TodayAppointmentsWidget
              appointments={todaysAppointments}
              isLoading={isLoading}
              onRefresh={refresh}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <FollowUpOverview
              followUps={followUps}
              isLoading={isLoading}
              onRefresh={refresh}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <RecentPatientsWidget patients={recentPatients} isLoading={isLoading} />
          </motion.div>
        </div>

        {/* Right 1 Column: Realtime Activity Feed */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <ActivityTimeline activities={activities} isLoading={isLoading} />
          </motion.div>
        </div>
      </div>

      {/* Quick Action Cards */}
      <motion.div variants={itemVariants}>
        <QuickActionsGrid />
      </motion.div>
    </motion.div>
  );
}
