import { ADMIN_EMAIL } from './ncert';

export const SPECIAL_NOTIFICATION_EMAIL = 'sahilmahmood289@gmail.com';

export const NOTIFICATION_SENDER_EMAILS: readonly string[] = [
  ADMIN_EMAIL.toLowerCase(),
  SPECIAL_NOTIFICATION_EMAIL.toLowerCase(),
];

export type NotificationCategory = 'info' | 'update' | 'exam' | 'urgent';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  senderEmail: string;
  createdAtMs: number;
  actionUrl?: string;
}

export interface NotificationPreferences {
  enabled: boolean;
  soundEnabled: boolean;
  systemPopupEnabled: boolean;
  lastReadAtMs: number;
}

export function canSendNotifications(email?: string | null): boolean {
  if (!email) return false;
  return NOTIFICATION_SENDER_EMAILS.includes(email.trim().toLowerCase());
}
