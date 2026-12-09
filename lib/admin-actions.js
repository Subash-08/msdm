'use server';

import { z } from 'zod';
import { getCloudinary } from './cloudinary.mjs';
import sharp from 'sharp';
import { isDeepStrictEqual } from 'node:util';
import { redirect } from 'next/navigation';
import { requireAdmin } from './auth';
import { services } from '../content/services';
import { entryKey, loadEditorialLinkOptions, MAX_RELATED_ENTRIES } from './editorial-links';

const text = (max, min = 1) => z.string().trim().min(min).max(max);
const slugSchema = z.string().max(85).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const lines = (value, max) => value.split('\n').map(line => line.trim()).filter(Boolean).slice(0, max);
const kinds = ['blog', 'case-study'];
const serviceSlugs = services.map(({ slug }) => slug);
const fields = {
  title: text(140), category: text(60, 0), description: text(350, 0),
  alt: text(200, 0), seoTitle: text(100, 0), seoDescription: text(250, 0),
};

export async function saveEntry(kind, originalSlug, previous, form) {
  const database = await requireAdmin();
  if (!kinds.includes(kind) || (originalSlug && !slugSchema.safeParse(originalSlug).success)) return { error: 'Invalid entry.' };
  const entries = database.collection('entries');
  const savedVersion = form.get('updatedAt');
  const original = originalSlug ? await entries.findOne({ kind, slug: originalSlug }) : null;
  if (originalSlug && !original) return { error: 'This entry no longer exists.' };
  if (original && (original.updatedAt ? new Date(original.updatedAt).toISOString() : '') !== savedVersion) return { error: 'Another edit was saved. Reload the entry and apply your changes again.' };
  const get = key => typeof form.get(key) === 'string' ? form.get(key) : '';
  const result = z.object(fields).safeParse(Object.fromEntries(Object.keys(fields).map(key => [key, get(key)])));
  const slug = slugSchema.safeParse(originalSlug || get('slug'));
  const status = z.enum(['draft', 'published', 'archived']).safeParse(get('status'));
  if (!result.success || !slug.success || !status.success) return { error: 'Check the required fields, character limits and URL slug.' };
  if (!original && await entries.findOne({ kind, slug: slug.data }, { projection: { _id: 1 } })) return { error: 'That URL slug is already in use.' };
  const publishing = status.data === 'published';
  if (publishing && (!result.data.category || !result.data.description)) return { error: 'Add a category and summary before publishing.' };

  const entry = { ...result.data, kind, slug: slug.data, status: status.data, updatedAt: new Date(), noindex: form.has('noindex') };
  const relatedEntries = [...new Set(form.getAll('relatedEntries').filter(Boolean))];
  if (relatedEntries.length > MAX_RELATED_ENTRIES) return { error: 'Choose up to three related entries.' };
  if (relatedEntries.length) {
    const options = await loadEditorialLinkOptions(database, entryKey(entry));
    if (relatedEntries.some(key => !options.some(option => option.key === key))) return { error: 'A related entry is no longer eligible. Reload the editor and choose a published entry.' };
  }
  entry.relatedEntries = relatedEntries;
  const selectedService = get('service');
  if (selectedService && !serviceSlugs.includes(selectedService)) return { error: 'Choose a valid related service.' };
  if (kind === 'case-study' && publishing && !selectedService) return { error: 'Choose the service associated with this case study before publishing.' };
  entry.service = selectedService;
  if (kind === 'blog') {
    const sections = get('sections').replace(/\r\n/g, '\n');
    const blocks = sections.trim().split(/\n\s*\n/).filter(Boolean);
    if (sections.length > 35000) return { error: 'Keep the article under 35,000 characters.' };
    const validSections = blocks.length > 0 && blocks.length <= 25
      && blocks.every(block => /^[^\n]{1,150}\n\S[\s\S]*$/.test(block));
    if (publishing && !validSections) return { error: 'Use a heading followed by its text for each section. Separate sections with a blank line.' };
    entry.sectionDraft = validSections ? '' : sections;
    entry.sections = (validSections ? blocks : []).map((block, index) => {
      const newline = block.indexOf('\n');
      return { id: 'step-' + (index + 1), heading: block.slice(0, newline), body: block.slice(newline + 1) };
    });
    entry.readTime = Math.max(1, Math.ceil(sections.trim().split(/\s+/).length / 220)) + ' min read';
    entry.author = get('author').trim().slice(0, 100) || 'MS Digital Media';
  } else {
    const min = publishing ? 1 : 0;
    const result = z.object({
      name: text(120, min), scope: text(160, min), goal: text(160, min),
      challenge: text(6000, min), approach: text(6000, min), review: text(6000, min), steps: text(3000, min), deliverables: text(3000, min),
      resultLabel: text(120, 0), resultValue: text(80, 0), evidenceNote: text(1800, 0), evidenceAlt: text(200, 0),
    }).safeParse(Object.fromEntries(['name','scope','goal','challenge','approach','review','steps','deliverables','resultLabel','resultValue','evidenceNote','evidenceAlt'].map(key => [key, get(key)])));
    if (!result.success) return { error: 'Complete the case study fields within the indicated limits.' };
    if (publishing && Boolean(result.data.resultLabel) !== Boolean(result.data.resultValue)) return { error: 'Enter both the result label and value, or leave both blank.' };
    Object.assign(entry, result.data, { sample: form.has('sample'), steps: lines(result.data.steps, 20), deliverables: lines(result.data.deliverables, 20) });
  }

  const cover = form.get('image');
  const evidence = kind === 'case-study' ? form.get('evidenceImage') : null;
  const files = [
    { file: cover, field: 'image', label: 'cover image' },
    { file: evidence, field: 'evidenceImage', label: 'evidence image' },
  ].filter(({ file }) => file?.size);
  entry.image = original?.image || '';
  if (publishing && (!entry.alt || (!entry.image && !cover?.size))) return { error: 'Publishing requires a cover image and image alt text.' };
  if (evidence?.size && (!entry.evidenceAlt || !entry.evidenceNote)) return { error: 'Add alt text and a source note for the evidence image.' };
  if (files.reduce((sum, { file }) => sum + file.size, 0) > 3_000_000) return { error: 'The cover and evidence uploads must total 3 MB or less.' };
  const uploads = [];
  let cloudinary;
  if (files.length) {
    try {
      cloudinary = getCloudinary();
    } catch {
      return { error: 'Check the Cloudinary server configuration.' };
    }
    if (!cloudinary) return { error: 'Configure Cloudinary before uploading images.' };
    const prepared = [];
    for (const { file, field, label } of files) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return { error: `Choose a JPEG, PNG or WebP for the ${label}.` };
      try {
        const bytes = Buffer.from(await file.arrayBuffer());
        const isJpeg = bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255]));
        const isPng = bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
        const isWebp = bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
        if (!isJpeg && !isPng && !isWebp) return { error: 'Choose a still JPEG, PNG or WebP image.' };
        const image = sharp(bytes, { limitInputPixels: 40_000_000 });
        const metadata = await image.metadata();
        if (!['jpeg', 'png', 'webp'].includes(metadata.format) || (metadata.pages || 1) > 1) return { error: 'Choose a still JPEG, PNG or WebP image.' };
        const maxWidth = field === 'evidenceImage' ? 2200 : 1800;
        const data = await image.rotate().resize({ width: maxWidth, height: 1800, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: field === 'evidenceImage' ? 92 : 85 }).toBuffer();
        prepared.push({ field, data });
      } catch {
        return { error: `The ${label} could not be decoded.` };
      }
    }
    for (const { field, data } of prepared) {
      let uploaded;
      try {
        uploaded = await new Promise((resolve, reject) => {
          cloudinary.uploader.upload_stream({ folder: 'msdm-editorial', resource_type: 'image' }, (error, result) => error ? reject(error) : resolve(result)).end(data);
        });
      } catch {
        await Promise.allSettled(uploads.map(id => cloudinary.uploader.destroy(id)));
        return { error: 'Cloudinary upload failed. Check the environment configuration and retry.' };
      }
      uploads.push(uploaded.public_id);
      entry[field] = uploaded.secure_url;
      entry[`${field}Width`] = uploaded.width;
      entry[`${field}Height`] = uploaded.height;
      if (field === 'evidenceImage') {
        entry.evidenceOriginalImage = null;
        entry.evidenceDisplayImage = null;
      }
    }
  }
  if (publishing) entry.publishedAt = original?.publishedAt || entry.updatedAt;
  const workflow = new Set(['updatedAt', 'publishedAt', 'status', 'noindex', 'kind', 'slug', 'sectionDraft']);
  const changed = Object.entries(entry).some(([key, value]) =>
    !workflow.has(key) && !isDeepStrictEqual(original?.[key] ?? (Array.isArray(value) ? [] : ''), value),
  );
  entry.contentUpdatedAt = changed || (publishing && !original?.publishedAt)
    ? entry.updatedAt
    : original?.contentUpdatedAt || original?.updatedAt || original?.publishedAt || entry.updatedAt;

  try {
    if (original) {
      const updated = await entries.updateOne({ _id: original._id, updatedAt: Object.hasOwn(original, 'updatedAt') ? original.updatedAt : { $exists: false } }, { $set: entry });
      if (!updated.matchedCount) {
        await Promise.allSettled(uploads.map(id => cloudinary.uploader.destroy(id)));
        return { error: 'Another edit was saved. Reload the entry and apply your changes again.' };
      }
    } else {
      await entries.insertOne(entry);
    }
  } catch (error) {
    // A network failure can have an ambiguous write outcome. Keep the image in that case.
    if (error.code === 11000) {
      await Promise.allSettled(uploads.map(id => cloudinary.uploader.destroy(id)));
      return { error: 'That URL slug is already in use.' };
    }
    return { error: 'The save could not be confirmed. Check the entry before retrying.' };
  }
  redirect('/admin/');
}
