'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { NotificationItem } from '../types/notification.types';
import { SearchBar } from '@/components/admin/SearchBar';
import {
  X,
  Bell,
  Check,
  Calendar,
  Clock,
  MessageSquare,
  User,
  Settings,
  Trash2,
  CheckCircle2,
  Filter,
} from 'lucide-react';

export interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  unreadCount: number;
  category: string;
  onCategoryChange: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteNotification: (id: string) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  unreadCount,
  category,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteNotification,
}) => {
  if (!isOpen) return null;

  const categories: { label: string; value: string }[] = [
    { label: 'All', value: 'all' },
    { label: 'Unread', value: 'unread' },
    { label: 'Appointments', value: 'appointment' },
    { label: 'Follow-ups', value: 'followup' },
    { label: 'Messages', value: 'message' },
    { label: 'Today', value: 'today' },
  ];

  const getCategoryIcon = (cat: NotificationItem['category']) => {
    switch (cat) {
      case 'appointment':
        return <Calendar className="w-4 h-4 text-sky-600 shrink-0" />;
      case 'followup':
        return <Clock className="w-4 h-4 text-amber-600 shrink-0" />;
      case 'message':
        return <MessageSquare className="w-4 h-4 text-blue-600 shrink-0" />;
      case 'patient':
        return <User className="w-4 h-4 text-emerald-600 shrink-0" />;
      default:
        return <Bell className="w-4 h-4 text-slate-500 shrink-0" />;
    }
  };

  const getPriorityStyle = (priority: NotificationItem['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'high':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
        />

        {/* Slide-over Drawer */}
        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-200"
          >
            {/* Header */}
            <div>
              <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-sky-600" />
                  <h3 className="font-bold text-slate-900 text-sm">Notification Center</h3>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-800 border border-sky-200">
                      {unreadCount} New
                    </span>
                  )}
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Filters & Search Bar */}
              <div className="p-4 border-b border-slate-100 space-y-3 bg-white">
                <SearchBar
                  value={searchQuery}
                  onChange={onSearchChange}
                  placeholder="Search notifications..."
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 overflow-x-auto pb-1">
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => onCategoryChange(cat.value)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all ${
                          category === cat.value
                            ? 'bg-slate-900 text-white shadow-xs'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {unreadCount > 0 && (
                    <button
                      onClick={onMarkAllAsRead}
                      className="text-[11px] text-sky-600 font-semibold hover:underline shrink-0 ml-2 flex items-center gap-1"
                    >
                      <Check className="w-3 h-3" />
                      <span>Mark all read</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Notifications Inbox List */}
              <div className="p-4 space-y-2.5 overflow-y-auto max-h-[calc(100vh-14rem)]">
                {notifications.length === 0 ? (
                  <div className="py-16 text-center text-xs text-slate-400 font-medium">
                    No notifications match your current filter.
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-3.5 rounded-xl border transition-all ${
                        notif.read
                          ? 'bg-white border-slate-200/80 text-slate-600'
                          : 'bg-sky-50/50 border-sky-200 text-slate-900 shadow-2xs'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">{getCategoryIcon(notif.category)}</div>
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-bold text-xs leading-snug truncate">{notif.title}</h4>
                            <span className="text-[10px] text-slate-400 font-medium shrink-0">{notif.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{notif.message}</p>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                            {notif.link ? (
                              <Link
                                href={notif.link}
                                onClick={onClose}
                                className="font-bold text-sky-600 hover:underline flex items-center gap-1"
                              >
                                <span>View Details →</span>
                              </Link>
                            ) : (
                              <span />
                            )}

                            <div className="flex items-center gap-1">
                              {!notif.read && (
                                <button
                                  onClick={() => onMarkAsRead(notif.id)}
                                  className="text-slate-400 hover:text-emerald-600 p-1"
                                  title="Mark as Read"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                onClick={() => onDeleteNotification(notif.id)}
                                className="text-slate-400 hover:text-rose-600 p-1"
                                title="Delete Notification"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 text-center text-xs text-slate-500 font-medium">
              Realtime Notification Stream Active
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
