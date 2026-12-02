import { sendEmail } from '@/lib/resend';

export interface EmailAppointmentDetails {
  patientName: string;
  email: string;
  phone: string;
  treatment: string;
  doctor?: string;
  date: string;
  time: string;
  reason?: string;
}

export interface EmailContactDetails {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface EmailFollowUpDetails {
  patientName: string;
  email: string;
  treatment: string;
  dueDate: string;
  title: string;
  notes?: string;
}

export class EmailService {
  private static emailWrapper(content: string): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #0f172a; margin: 0; padding: 20px; }
          .card { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
          .header { background: #0f172a; color: #ffffff; padding: 24px; text-align: center; }
          .header h1 { margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.5px; }
          .header p { margin: 4px 0 0 0; font-size: 12px; color: #38bdf8; text-transform: uppercase; tracking: 1px; }
          .body { padding: 28px; font-size: 14px; line-height: 1.6; color: #334155; }
          .info-table { width: 100%; border-collapse: collapse; margin: 20px 0; background: #f8fafc; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0; }
          .info-table td { padding: 12px 16px; border-bottom: 1px solid #e2e8f0; font-size: 13px; }
          .info-table td.label { font-weight: 600; color: #64748b; width: 35%; }
          .info-table td.value { font-weight: 700; color: #0f172a; }
          .button { display: inline-block; background: #0284c7; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; font-size: 13px; margin-top: 16px; }
          .footer { background: #f1f5f9; padding: 16px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <h1>ÉLITE DENTAL ATELIER</h1>
            <p>Precision Dentistry & Aesthetic Excellence</p>
          </div>
          <div class="body">
            ${content}
          </div>
          <div class="footer">
            © ${new Date().getFullYear()} Élite Dental Atelier. 742 Fifth Avenue, Suite 1200, New York, NY 10019.<br/>
            This is an automated concierge notification.
          </div>
        </div>
      </body>
      </html>
    `;
  }

  // 1. Appointment Confirmation Email (to Patient)
  static async sendAppointmentConfirmation(apt: EmailAppointmentDetails) {
    const html = this.emailWrapper(`
      <h2 style="margin-top:0; color:#0f172a;">Appointment Confirmed</h2>
      <p>Dear <strong>${apt.patientName}</strong>,</p>
      <p>Your appointment at Élite Dental Atelier has been successfully confirmed. Our clinical specialists look forward to providing you with an exceptional healthcare experience.</p>

      <table class="info-table">
        <tr><td class="label">Patient Name</td><td class="value">${apt.patientName}</td></tr>
        <tr><td class="label">Treatment</td><td class="value" style="color:#0284c7;">${apt.treatment}</td></tr>
        <tr><td class="label">Specialist</td><td class="value">${apt.doctor || 'First Available Specialist'}</td></tr>
        <tr><td class="label">Date</td><td class="value">${apt.date}</td></tr>
        <tr><td class="label">Time</td><td class="value">${apt.time}</td></tr>
      </table>

      <p style="font-size:12px; color:#64748b;">If you need to reschedule or have any questions prior to your visit, please contact our concierge line at <strong>+1 (555) 234-5678</strong>.</p>
    `);

    return sendEmail({
      to: apt.email,
      subject: `Appointment Confirmed - ${apt.treatment} | Élite Dental Atelier`,
      html,
    });
  }

  // 2. Appointment Rescheduled Email
  static async sendAppointmentRescheduled(apt: EmailAppointmentDetails) {
    const html = this.emailWrapper(`
      <h2 style="margin-top:0; color:#0f172a;">Appointment Rescheduled</h2>
      <p>Dear <strong>${apt.patientName}</strong>,</p>
      <p>Your appointment schedule has been updated. Please review your new date and time details below:</p>

      <table class="info-table">
        <tr><td class="label">Treatment</td><td class="value" style="color:#0284c7;">${apt.treatment}</td></tr>
        <tr><td class="label">New Date</td><td class="value">${apt.date}</td></tr>
        <tr><td class="label">New Time</td><td class="value">${apt.time}</td></tr>
        <tr><td class="label">Specialist</td><td class="value">${apt.doctor || 'First Available Specialist'}</td></tr>
      </table>
    `);

    return sendEmail({
      to: apt.email,
      subject: `Appointment Rescheduled - ${apt.treatment} | Élite Dental Atelier`,
      html,
    });
  }

  // 3. Appointment Cancelled Email
  static async sendAppointmentCancelled(apt: EmailAppointmentDetails) {
    const html = this.emailWrapper(`
      <h2 style="margin-top:0; color:#0f172a;">Appointment Cancellation</h2>
      <p>Dear <strong>${apt.patientName}</strong>,</p>
      <p>Your appointment for <strong>${apt.treatment}</strong> scheduled on ${apt.date} at ${apt.time} has been cancelled.</p>
      <p>If you wish to rebook at a more convenient time, you may book online or contact our reception concierge.</p>
    `);

    return sendEmail({
      to: apt.email,
      subject: `Appointment Cancelled - ${apt.treatment} | Élite Dental Atelier`,
      html,
    });
  }

  // 4. Appointment Completed Email
  static async sendAppointmentCompleted(apt: EmailAppointmentDetails) {
    const html = this.emailWrapper(`
      <h2 style="margin-top:0; color:#0f172a;">Post-Treatment Care & Thank You</h2>
      <p>Dear <strong>${apt.patientName}</strong>,</p>
      <p>Thank you for visiting Élite Dental Atelier today for your <strong>${apt.treatment}</strong> procedure. We hope your experience was seamless and comfortable.</p>
      <p>Our team will follow up with you to ensure optimal recovery and satisfaction.</p>
    `);

    return sendEmail({
      to: apt.email,
      subject: `Thank You for Your Visit | Élite Dental Atelier`,
      html,
    });
  }

  // 5. Contact Form Submission Email (to Clinic)
  static async sendContactMessageAlert(contact: EmailContactDetails) {
    const fallbackEmail = process.env.CLINIC_NOTIFICATION_EMAIL || 'adityabusinesslab@gmail.com';
    const html = this.emailWrapper(`
      <h2 style="margin-top:0; color:#0f172a;">New Patient Inquiry</h2>
      <p>A new message has been submitted via the public clinic contact form:</p>

      <table class="info-table">
        <tr><td class="label">Name</td><td class="value">${contact.name}</td></tr>
        <tr><td class="label">Email</td><td class="value">${contact.email}</td></tr>
        <tr><td class="label">Phone</td><td class="value">${contact.phone || 'N/A'}</td></tr>
        <tr><td class="label">Subject</td><td class="value">${contact.subject || 'General Inquiry'}</td></tr>
      </table>

      <div style="background:#f8fafc; padding:16px; border-radius:8px; border:1px solid #e2e8f0; font-size:13px; color:#334155;">
        <strong>Message Content:</strong><br/>
        ${contact.message}
      </div>
    `);

    return sendEmail({
      to: fallbackEmail,
      subject: `[New Inquiry] ${contact.name} - ${contact.subject || 'Contact Form'}`,
      html,
    });
  }

  // 6. Newsletter Subscription Welcome Email
  static async sendNewsletterWelcome(email: string) {
    const html = this.emailWrapper(`
      <h2 style="margin-top:0; color:#0f172a;">Welcome to Élite Dental Insights</h2>
      <p>Thank you for subscribing to the official Élite Dental Atelier newsletter.</p>
      <p>You will receive exclusive updates on advanced aesthetic dentistry, computer-guided implant innovations, and preventative oral care tips.</p>
    `);

    return sendEmail({
      to: email,
      subject: `Welcome to Élite Dental Insights`,
      html,
    });
  }

  // 7. Follow-up Reminder Email
  static async sendFollowUpReminder(followUp: EmailFollowUpDetails) {
    const html = this.emailWrapper(`
      <h2 style="margin-top:0; color:#0f172a;">Post-Treatment Checkup Reminder</h2>
      <p>Dear <strong>${followUp.patientName}</strong>,</p>
      <p>This is a reminder for your post-treatment follow-up checkup for <strong>${followUp.treatment}</strong>.</p>
      <table class="info-table">
        <tr><td class="label">Reminder Title</td><td class="value">${followUp.title}</td></tr>
        <tr><td class="label">Due Date</td><td class="value">${followUp.dueDate}</td></tr>
      </table>
    `);

    return sendEmail({
      to: followUp.email,
      subject: `Post-Treatment Follow-up Reminder - ${followUp.treatment}`,
      html,
    });
  }
}
