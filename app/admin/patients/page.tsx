'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { usePatients } from '@/features/patients/hooks/usePatients';
import { PatientService } from '@/features/patients/services/patient.service';
import { Patient } from '@/features/patients/types';
import { PatientStatsHeader } from '@/features/patients/components/PatientStatsHeader';
import { PatientFilterBar } from '@/features/patients/components/PatientFilterBar';
import { PatientTable } from '@/features/patients/components/PatientTable';
import { PatientDetailDrawer } from '@/features/patients/components/PatientDetailDrawer';
import { AddPatientModal } from '@/features/patients/components/AddPatientModal';
import { EditPatientModal } from '@/features/patients/components/EditPatientModal';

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

export default function AdminPatientsPage() {
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [patientToEdit, setPatientToEdit] = useState<Patient | null>(null);

  const { patients, isLoading, error, refresh } = usePatients({
    search: search || undefined,
    status: statusFilter === 'All' ? undefined : (statusFilter as any),
  });

  const handleViewPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsDrawerOpen(true);
  };

  const handleEditPatient = (patient: Patient) => {
    setPatientToEdit(patient);
    setIsEditModalOpen(true);
  };

  const handleDeletePatient = async (id: string) => {
    if (confirm('Are you sure you want to delete this patient record?')) {
      await PatientService.delete(id);
      refresh();
    }
  };

  const handleExportCSV = () => {
    const csvRows = [
      ['ID', 'FullName', 'Email', 'Phone', 'Gender', 'Status', 'MedicalHistory', 'RegisteredAt'],
      ...patients.map((p) => [
        p.id,
        p.full_name,
        p.email,
        p.phone,
        p.gender || 'N/A',
        p.status || 'Active',
        p.medical_history || 'None',
        new Date(p.created_at).toLocaleDateString(),
      ]),
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `elite-patients-export-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 select-none max-w-7xl"
    >
      {/* Page Title Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Patient Directory</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              {patients.length} Registered
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Centralized patient profiles, contact coordinates, medical history, and clinical records.
          </p>
        </div>
      </motion.div>

      {/* Stats Summary Header */}
      <motion.div variants={itemVariants}>
        <PatientStatsHeader patients={patients} />
      </motion.div>

      {/* Search & Filter Toolbar */}
      <motion.div variants={itemVariants}>
        <PatientFilterBar
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onAddPatient={() => setIsAddModalOpen(true)}
          onExportCSV={handleExportCSV}
        />
      </motion.div>

      {/* Patient Directory Table */}
      <motion.div variants={itemVariants}>
        {isLoading ? (
          <div className="bg-white rounded-xl border border-slate-200/80 p-12 text-center text-xs text-slate-400 font-medium animate-pulse">
            Loading patient directory records...
          </div>
        ) : (
          <PatientTable
            patients={patients}
            onViewPatient={handleViewPatient}
            onEditPatient={handleEditPatient}
            onDeletePatient={handleDeletePatient}
          />
        )}
      </motion.div>

      {/* Slide-over Patient Profile Drawer */}
      <PatientDetailDrawer
        patient={selectedPatient}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onEdit={handleEditPatient}
      />

      {/* Register Patient Modal */}
      <AddPatientModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={refresh}
      />

      {/* Edit Patient Modal */}
      <EditPatientModal
        patient={patientToEdit}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={refresh}
      />
    </motion.div>
  );
}
