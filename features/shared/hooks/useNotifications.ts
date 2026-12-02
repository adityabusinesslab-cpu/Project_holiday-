'use client';

import { useState, useEffect, useCallback } from 'react';
import { NotificationService } from '../services/notification.service';
import { NotificationItem, NotificationCategory } from '../types/notification.types';
import { useRealtimeSubscription } from './useRealtime';

export function useNotifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [category, setCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  const fetchNotifications = useCallback(async () => {
    setIsLoading(true);
    const res = await NotificationService.getNotifications(category, searchQuery);
    if (res.success && res.data) {
      setNotifications(res.data);
    }
    setIsLoading(false);
  }, [category, searchQuery]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Realtime subscriptions across all clinic activity tables
  useRealtimeSubscription('appointments', () => fetchNotifications());
  useRealtimeSubscription('follow_ups', () => fetchNotifications());
  useRealtimeSubscription('patients', () => fetchNotifications());
  useRealtimeSubscription('clinic_settings', () => fetchNotifications());

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    NotificationService.markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    NotificationService.markAllAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    NotificationService.deleteNotification(id);
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return {
    notifications,
    unreadCount,
    category,
    setCategory,
    searchQuery,
    setSearchQuery,
    isLoading,
    drawerOpen,
    setDrawerOpen,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    refresh: fetchNotifications,
  };
}
