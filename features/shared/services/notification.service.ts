import { supabaseClient } from '@/lib/supabase/client';
import { ApiResponse } from '@/types/database.types';
import { NotificationItem, NotificationCategory } from '../types/notification.types';

export class NotificationService {
  private static inMemoryNotifications: NotificationItem[] = [];

  static async getNotifications(
    category: string = 'all',
    search: string = ''
  ): Promise<ApiResponse<NotificationItem[]>> {
    try {
      const todayStr = new Date().toISOString().split('T')[0];

      // Query appointments & follow-ups to generate live dynamic notifications
      const [apptsRes, followUpsRes, messagesRes] = await Promise.all([
        supabaseClient.from('appointments').select('*').order('created_at', { ascending: false }).limit(10),
        supabaseClient.from('follow_ups').select('*, patient:patients(*)').order('due_date', { ascending: true }).limit(10),
        supabaseClient.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(5),
      ]);

      const items: NotificationItem[] = [];

      // 1. Appointments notifications
      if (apptsRes.data) {
        apptsRes.data.forEach((a) => {
          items.push({
            id: `notif_apt_${a.id}`,
            title: `Appointment: ${a.patient_name}`,
            message: `${a.treatment} scheduled for ${a.appointment_date} at ${a.appointment_time} (${a.status})`,
            type: 'appointment',
            category: 'appointment',
            priority: a.status === 'Pending' ? 'high' : 'medium',
            read: false,
            timestamp: new Date(a.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            created_at: a.created_at,
            link: '/admin/appointments',
          });
        });
      }

      // 2. Follow-ups notifications
      if (followUpsRes.data) {
        followUpsRes.data.forEach((f) => {
          const isOverdue = f.due_date < todayStr && f.status !== 'Completed';
          const isToday = f.due_date === todayStr && f.status !== 'Completed';
          const pName = (f.patient as any)?.full_name || 'Patient';

          if (isOverdue || isToday) {
            items.push({
              id: `notif_fup_${f.id}`,
              title: isOverdue ? `Overdue Follow-up: ${pName}` : `Follow-up Due Today: ${pName}`,
              message: `Title: "${f.title}" (${f.priority} Priority)`,
              type: 'followup',
              category: 'followup',
              priority: isOverdue ? 'urgent' : 'high',
              read: false,
              timestamp: f.due_date,
              created_at: f.created_at,
              link: '/admin/follow-ups',
            });
          }
        });
      }

      // 3. Contact messages notifications
      if (messagesRes.data) {
        messagesRes.data.forEach((m) => {
          items.push({
            id: `notif_msg_${m.id}`,
            title: `Inquiry from ${m.name}`,
            message: m.subject || m.message.substring(0, 60),
            type: 'message',
            category: 'message',
            priority: 'medium',
            read: false,
            timestamp: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            created_at: m.created_at,
            link: '/admin/dashboard',
          });
        });
      }

      // Merge with custom in-memory created notifications
      let combined = [...this.inMemoryNotifications, ...items];

      // Category Filter
      if (category && category !== 'all') {
        if (category === 'unread') {
          combined = combined.filter((n) => !n.read);
        } else if (category === 'today') {
          combined = combined.filter((n) => n.created_at.startsWith(todayStr));
        } else {
          combined = combined.filter((n) => n.category === category);
        }
      }

      // Search Filter
      if (search && search.trim().length > 0) {
        const q = search.trim().toLowerCase();
        combined = combined.filter(
          (n) => n.title.toLowerCase().includes(q) || n.message.toLowerCase().includes(q)
        );
      }

      return { success: true, data: combined };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch notifications';
      return { success: false, error: message };
    }
  }

  static createNotification(notif: NotificationItem) {
    this.inMemoryNotifications.unshift(notif);
  }

  static markAsRead(id: string) {
    this.inMemoryNotifications = this.inMemoryNotifications.map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
  }

  static markAllAsRead() {
    this.inMemoryNotifications = this.inMemoryNotifications.map((n) => ({ ...n, read: true }));
  }

  static deleteNotification(id: string) {
    this.inMemoryNotifications = this.inMemoryNotifications.filter((n) => n.id !== id);
  }
}
