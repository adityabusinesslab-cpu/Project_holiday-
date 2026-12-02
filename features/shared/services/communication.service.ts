import { EmailService, EmailAppointmentDetails, EmailContactDetails, EmailFollowUpDetails } from './email.service';
import { CommunicationPayload } from '../types/notification.types';

export class CommunicationService {
  // 1. Transactional Email Dispatch
  static async sendEmail(type: 'confirmation' | 'reschedule' | 'cancellation' | 'completed' | 'followup', details: any) {
    switch (type) {
      case 'confirmation':
        return EmailService.sendAppointmentConfirmation(details as EmailAppointmentDetails);
      case 'reschedule':
        return EmailService.sendAppointmentRescheduled(details as EmailAppointmentDetails);
      case 'cancellation':
        return EmailService.sendAppointmentCancelled(details as EmailAppointmentDetails);
      case 'completed':
        return EmailService.sendAppointmentCompleted(details as EmailAppointmentDetails);
      case 'followup':
        return EmailService.sendFollowUpReminder(details as EmailFollowUpDetails);
    }
  }

  // 2. WhatsApp Template Message Link Generator
  static generateWhatsAppUrl(phone: string, patientName: string, treatment: string, topic: string): string {
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    const message = encodeURIComponent(
      `Hello ${patientName}, this is Élite Dental Atelier. We are following up regarding your ${treatment} ${topic}. Please let us know if you have any questions or if you'd like to reach our concierge!`
    );
    return `https://wa.me/${cleanPhone}?text=${message}`;
  }

  // 3. SMS Gateway Placeholder
  static async sendSMSPlaceholder(phone: string, message: string) {
    console.log(`[SMS Dispatch Placeholder] To: ${phone} | Content: ${message}`);
    return { success: true, messageId: `sms_${Date.now()}` };
  }

  // 4. Push Notification Placeholder
  static async sendPushPlaceholder(userId: string, title: string, body: string) {
    console.log(`[Push Notification Placeholder] User: ${userId} | Title: ${title} | Body: ${body}`);
    return { success: true, pushId: `push_${Date.now()}` };
  }
}
