'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CalendarDays, Users, Clock, Settings, ArrowRight } from 'lucide-react';

export const QuickActionsGrid: React.FC = () => {
  const actions = [
    {
      title: 'View Appointments',
      description: 'Manage bookings & time slots',
      icon: CalendarDays,
      href: '/admin/appointments',
      badge: 'Schedule',
      color: 'bg-sky-50 text-sky-700 border-sky-200',
    },
    {
      title: 'View Patients',
      description: 'Directory & patient records',
      icon: Users,
      href: '/admin/patients',
      badge: 'Directory',
      color: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      title: "Today's Follow-ups",
      description: 'Checkups & treatment reminders',
      icon: Clock,
      href: '/admin/follow-ups',
      badge: 'Reminders',
      color: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      title: 'Clinic Settings',
      description: 'Operating hours & profile settings',
      icon: Settings,
      href: '/admin/settings',
      badge: 'Configure',
      color: 'bg-slate-100 text-slate-700 border-slate-200',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quick Module Navigation</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.title} href={action.href}>
              <motion.div
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${action.color}`}>
                      {action.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    {action.title}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-1 line-clamp-2">{action.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-sky-600">
                  <span>Open Page</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
