'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Trash2, Download, CheckSquare } from 'lucide-react';

export interface BulkActionsBarProps {
  selectedCount: number;
  onBulkConfirm: () => void;
  onBulkCancel: () => void;
  onBulkDelete: () => void;
  onExportCSV: () => void;
  onClearSelection: () => void;
}

export const BulkActionsBar: React.FC<BulkActionsBarProps> = ({
  selectedCount,
  onBulkConfirm,
  onBulkCancel,
  onBulkDelete,
  onExportCSV,
  onClearSelection,
}) => {
  if (selectedCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white rounded-2xl px-5 py-3 shadow-2xl border border-slate-800 flex items-center gap-4 text-xs font-semibold select-none"
      >
        <div className="flex items-center gap-2 pr-3 border-r border-slate-800">
          <CheckSquare className="w-4 h-4 text-sky-400" />
          <span>{selectedCount} Selected</span>
          <button
            onClick={onClearSelection}
            className="text-[11px] text-slate-400 hover:text-white underline ml-1"
          >
            Clear
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onBulkConfirm}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Confirm Selected</span>
          </button>

          <button
            onClick={onBulkCancel}
            className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <XCircle className="w-3.5 h-3.5" />
            <span>Cancel Selected</span>
          </button>

          <button
            onClick={onBulkDelete}
            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>

          <button
            onClick={onExportCSV}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-sky-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
