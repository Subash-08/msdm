'use server';

import { z } from 'zod';
import { getCloudinary } from './cloudinary.mjs';
import sharp from 'sharp';
import { redirect } from 'next/navigation';
import { requireAdmin } from './auth';

const text = (max, min = 1) => z.string().trim().min(min).max(max);
const slugSchema = z.string().max(85).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const lines = (value, max) => value.split('\n').map(line => line.trim()).filter(Boolean).slice(0, max);
const kinds = ['blog', 'case-study'];
const services = ['seo', 'social-media-marketing', 'social-media-management', 'web-development', 'personal-branding', 'copy-writing', 'google-ads'];
const fields = {
  title: text(140), category: text(60), description: text(350),
  alt: text(200, 0), seoTitle: text(100, 0), seoDescription: text(250, 0),
};

export async function saveEntry(kind, originalSlug, previous, form) {
  const database = await requireAdmin();
  if (!kinds.includes(kind) || (originalSlug && !slugSchema.safeParse(originalSlug).success)) return { error: 'Invalid entry.' };
  const entries = database.collection('entries');
  const savedVersion = form.get('updatedAt');
  const original = originalSlug ? await entries.findOne({ kind, slug: originalSlug }) : null;
  if (originalSlug && !original) return { error: 'This entry no longer exists.' };
  if (original && (original.updatedAt?.toISOString() || '') !== savedVersion) return { error: 'Another edit was saved. Reload the entry and apply your changes again.' };
  const get = key => typeof form.get(key) === 'string' ? form.get(key) : '';
  const result = z.object(fields).safeParse(Object.fromEntries(Object.keys(fields).map(key => [key, get(key)])));
  const slug = slugSchema.safeParse(originalSlug || get('slug'));
  const status = z.enum(['draft', 'published', 'archived']).safeParse(get('status'));
  if (!result.success || !slug.success || !status.success) return { error: 'Check the required fields, character limits and URL slug.' };
  if (!original && await entries.findOne({ kind, slug: slug.data }, { projection: { _id: 1 } })) return { error: 'That URL slug is already in use.' };

  const entry = { ...result.data, kind, slug: slug.data, status: status.data, updatedAt: new Date(), noindex: form.has('noindex') };
  if (kind === 'blog') {
    const sections = get('sections').replace(/\r\n/g, '\n');
    const blocks = sections.trim().split(/\n\s*\n/).filter(Boolean);
    if (sections.length > 35000 || !sections.trim() || blocks.length > 25 || blocks.some(block => !/^[^\n]{1,150}\n\S[\s\S]*$/.test(block))) return { error: 'Use a heading followed by its text for each section. Separate sections with a blank line.' };
    entry.sections = blocks.map((block, index) => {
      const newline = block.indexOf('\n');
      return { id: 'step-' + (index + 1), heading: block.slice(0, newline), body: block.slice(newline + 1) };
    });
    entry.readTime = Math.max(1, Math.ceil(sections.trim().split(/\s+/).length / 220)) + ' min read';
    entry.author = get('author').trim().slice(0, 100) || 'MS Digital Media';
  } else {
    const result = z.object({
      name: text(120), scope: text(160), goal: text(160), service: z.enum(services),
      challenge: text(6000), approach: text(6000), review: text(6000), steps: text(3000), deliverables: text(3000),
    }).safeParse(Object.fromEntries(['name','scope','goal','service','challenge','approach','review','steps','deliverables'].map(key => [key, get(key)])));
    if (!result.success) return { error: 'Complete the case study fields within the indicated limits.' };
    Object.assign(entry, result.data, { sample: form.has('sample'), steps: lines(result.data.steps, 20), deliverables: lines(result.data.deliverables, 20) });
  }

  const file = form.get('image');
  entry.image = original?.image || '';
  if (status.data === 'published' && (!entry.alt || (!entry.image && !file?.size))) return { error: 'Publishing requires a cover image and image alt text.' };
  let uploaded;
  let cloudinary;
  if (file?.size) {
    if (file.size > 3_000_000 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return { error: 'Choose a JPEG, PNG or WebP image up to 3 MB.' };
    try {
      cloudinary = getCloudinary();
    } catch {
      return { error: 'Check the Cloudinary server configuration.' };
    }
    if (!cloudinary) return { error: 'Configure Cloudinary before uploading images.' };
    let data;
    try {
      const bytes = Buffer.from(await file.arrayBuffer());
      const isJpeg = bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255]));
      const isPng = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
      const isWebp = bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
      if (!isJpeg && !isPng && !isWebp) return { error: 'Choose a still JPEG, PNG or WebP image.' };
      const image = sharp(bytes, { limitInputPixels: 40_000_000 });
      const metadata = await image.metadata();
      if (!['jpeg','png','webp'].includes(metadata.format) || (metadata.pages || 1) > 1) return { error: 'Choose a still JPEG, PNG or WebP image.' };
      data = await image.rotate().resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
    } catch {
      return { error: 'The image could not be decoded.' };
    }
    try {
      uploaded = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ folder: 'msdm-editorial', resource_type: 'image' }, (error, result) => error ? reject(error) : resolve(result)).end(data);
      });
    } catch {
      return { error: 'Cloudinary upload failed. Check the product environment and retry.' };
    }
    entry.image = uploaded.secure_url;
    entry.imageWidth = uploaded.width;
    entry.imageHeight = uploaded.height;
  }
  if (status.data === 'published') entry.publishedAt = original?.publishedAt || new Date();

  try {
    if (original) {
      const updated = await entries.updateOne({ _id: original._id, updatedAt: original.updatedAt ?? { $exists: false } }, { $set: entry });
      if (!updated.matchedCount) {
        if (uploaded) await cloudinary.uploader.destroy(uploaded.public_id).catch(() => {});
        return { error: 'Another edit was saved. Reload the entry and apply your changes again.' };
      }
    } else {
      await entries.insertOne(entry);
    }
  } catch (error) {
    // A network failure can have an ambiguous write outcome. Keep the image in that case.
    if (error.code === 11000) {
      if (uploaded) await cloudinary.uploader.destroy(uploaded.public_id).catch(() => {});
      return { error: 'That URL slug is already in use.' };
    }
    return { error: 'The save could not be confirmed. Check the entry before retrying.' };
  }
  redirect('/admin/');
}
