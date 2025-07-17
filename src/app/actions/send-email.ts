'use server';

import * as z from 'zod';
import { Resend } from 'resend';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
  const rawData = Object.fromEntries(formData.entries());
  const parsed = formSchema.safeParse(rawData);

  if (!parsed.success) {
    return { success: false, error: 'Invalid data' };
  }

  const { name, email, message } = parsed.data;

  try {
    const data = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'hello@asbaetech.com',
      reply_to: email,
      subject: `New message from ${name} via your portfolio`,
      html: `<p>You have a new message from <strong>${name}</strong> (${email}):</p><p>${message}</p>`,
    });
    console.log('Email sent successfully:', data);
    return { success: true, data };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: 'Failed to send email' };
  }
}
