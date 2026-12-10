'use server';

import { z } from 'zod';
import { company } from '../../content/company';
import { services } from '../../content/services';
import { db } from '../../lib/db.mjs';
import { absolute } from '../../lib/seo';

const text = max => z.string().trim().max(max);
const validServices = new Set(services.map(service => service.enquiry?.value || service.slug));
const enquirySchema = z.object({
  id: z.uuid(),
  name: text(100).min(2),
  business: text(120),
  phone: text(30).regex(/^\+?[0-9 ()-]+$/).refine(phone => /^\d{7,15}$/.test(phone.replace(/\D/g, ''))),
  email: z.union([z.literal(''), z.email().max(160)]),
  service: z.string().refine(value => !value || validServices.has(value)),
  message: text(1200),
  consent: z.literal('yes'),
  website: z.literal(''),
  landingPage: text(250).regex(/^\/(?!\/)[^?#]*$/),
  utmSource: text(100),
  utmMedium: text(100),
  utmCampaign: text(100),
});

async function notifyTeam(id) {
  const { RESEND_API_KEY: key, ENQUIRY_FROM_EMAIL: from } = process.env;
  if (!key || !from) return;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', 'Idempotency-Key': 'msdm-enquiry-' + id },
      body: JSON.stringify({
        from,
        to: [company.email],
        subject: 'New MSDM website enquiry',
        text: 'A new enquiry is available in the admin inbox. ' + absolute('/admin/enquiries/'),
      }),
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) console.error('[enquiry] Notification rejected', response.status);
  } catch (error) {
    console.error('[enquiry] Notification failed', error.name);
  }
}

export async function submitEnquiry(input) {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) return { error: 'Check your name, phone number, email and contact consent, then try again.' };

  const { id, website, consent, ...fields } = parsed.data;
  try {
    const database = await db();
    const enquiries = database.collection('enquiries');
    if (await enquiries.findOne({ _id: id }, { projection: { _id: 1 } })) return { ok: true };

    const createdAt = new Date();
    const minute = Math.floor(createdAt.getTime() / 60000);
    const limit = await database.collection('requestLimits').findOneAndUpdate(
      { _id: 'enquiries' },
      [{ $set: {
        count: { $cond: [{ $eq: ['$minute', minute] }, { $add: ['$count', 1] }, 1] },
        minute,
      } }],
      { upsert: true, returnDocument: 'after' },
    );
    if (limit.count > 25) return { error: 'The form is busy. Try again in a minute, or call or message us directly.' };

    try {
      await enquiries.insertOne({ _id: id, ...fields, contactConsent: true, createdAt, status: 'new' });
    } catch (error) {
      if (error.code === 11000) return { ok: true };
      throw error;
    }
    await notifyTeam(id);
    return { ok: true };
  } catch (error) {
    console.error('[enquiry] Save failed', error.name);
    return { error: 'We couldn’t save your enquiry. Try again or reach us by phone, email or WhatsApp.' };
  }
}
