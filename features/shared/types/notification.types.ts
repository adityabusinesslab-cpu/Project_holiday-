export type NotificationCategory =
  | 'appointment'
  | 'patient'
  | 'followup'
  | 'settings'
  | 'message'
  | 'system';

export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'appointment' | 'followup' | 'message' | 'patient' | 'system';
  category: NotificationCategory;
  priority: NotificationPriority;
  read: boolean;
  timestamp: string;
  created_at: string;
  link?: string;
  metadata?: Record<string, unknown>;
}

export type CommunicationType = 'email' | 'whatsapp' | 'sms' | 'call' | 'push';

export interface CommunicationPayload {
  type: CommunicationType;
  recipient: string;
  subject?: string;
  content: string;
  metadata?: Record<string, unknown>;
}

export interface ActivityLogItem {
  id: string;
  action: string;
  description: string;
  actor: string;
  timestamp: string;
  category: NotificationCategory;
}
