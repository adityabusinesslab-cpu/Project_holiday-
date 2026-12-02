'use client';

import React from 'react';
import { Bell } from 'lucide-react';
import { useNotifications } from '@/features/shared/hooks/useNotifications';
import { NotificationDrawer } from '@/features/shared/components/NotificationDrawer';

export const NotificationBell: React.FC = () => {
  const {
    notifications,
    unreadCount,
    category,
    setCategory,
    searchQuery,
    setSearchQuery,
    drawerOpen,
    setDrawerOpen,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotifications();

  return (
    <div className="relative select-none">
      <button
        onClick={() => setDrawerOpen(true)}
        className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors relative"
        aria-label="View notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-sky-500 rounded-full ring-2 ring-white animate-pulse" />
        )}
      </button>

      {/* Notification Drawer */}
      <NotificationDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        notifications={notifications}
        unreadCount={unreadCount}
        category={category}
        onCategoryChange={setCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onMarkAsRead={markAsRead}
        onMarkAllAsRead={markAllAsRead}
        onDeleteNotification={deleteNotification}
      />
    </div>
  );
};
