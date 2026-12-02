'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

export interface DashboardCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: LucideIcon;
  description?: string;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  change,
  changeType = 'positive',
  icon: Icon,
  description,
}) => {
  const changeColors = {
    positive: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    negative: 'text-rose-700 bg-rose-50 border-rose-200',
    neutral: 'text-slate-700 bg-slate-50 border-slate-200',
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">{title}</span>
        {Icon && (
          <div className="p-2 rounded-lg bg-sky-50 text-sky-600">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <motion.span
          key={String(value)}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
          className="text-2xl font-bold text-slate-900 tracking-tight"
        >
          {value}
        </motion.span>
        {change && (
          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${changeColors[changeType]}`}>
            {change}
          </span>
        )}
      </div>

      {description && <p className="text-xs text-slate-500 mt-2 font-medium">{description}</p>}
    </motion.div>
  );
};
