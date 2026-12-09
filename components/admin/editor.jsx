'use client';

import { startTransition, useActionState, useState } from 'react';
import { saveEntry } from '../../lib/admin-actions';
import { company } from '../../content/company';
import { legacyArticleServices } from '../../content/services';

export default function Editor({ kind, entry, services, linkOptions }) {
  const [state, action, pending] = useActionState(saveEntry.bind(null, kind, entry.slug || null), {});
  const [preview, setPreview] = useState(entry);
  const title = preview.seoTitle?.trim() || preview.title?.trim() || 'Page title';
  const description = preview.seoDescription?.trim() || preview.description?.trim() || 'Add a summary or an SEO description.';
  const service = entry.service ?? (kind === 'blog' ? legacyArticleServices[entry.slug]?.slug : '');
  function field(name, label, maxLength, { area = false, required = false, value } = {}) {
    const Element = area ? 'textarea' : 'input';
    return <label>{label}<Element name={name} defaultValue={value ?? entry[name] ?? ''} required={required} maxLength={maxLength} /></label>;
  }
  return <form className="admin-form admin-panel" action={action} onChange={event => {
    const { name, value } = event.target;
    if (['slug', 'title', 'description', 'seoTitle', 'seoDescription'].includes(name)) {
      setPreview(current => ({ ...current, [name]: value }));
    }
  }} onSubmit={event => {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    startTransition(() => action(form));
  }}>
    <input type="hidden" name="updatedAt" value={entry.updatedAt ? new Date(entry.updatedAt).toISOString() : ""} />
    {state.error && <p role="alert">{state.error}</p>}
    <fieldset><legend>Publication</legend>
      {field('title', 'Heading', 140, { required: true })}
      {entry.slug ? <p>URL slug <code>{entry.slug}</code></p> : <label>URL slug<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={85} placeholder="example-title" /></label>}
      {field('category', 'Category', 60)}
      {field('description', 'Summary', 350, { area: true })}
      <label>Status<select name="status" defaultValue={entry.status || 'draft'}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
    </fieldset>
    <fieldset><legend>{kind === 'blog' ? 'Article' : 'Case study'}</legend>
      {kind === 'blog' ? <>
        {field('author', 'Author', 100, { required: false, value: entry.author || 'MS Digital Media' })}
        {field('sections', 'Sections — heading on the first line, text below, blank line between sections', 35000, { area: true, value: entry.sectionDraft || entry.sections?.map(section => section.heading + '\n' + section.body).join('\n\n') })}
      </> : <>
        {field('name', 'Business or project name', 120)}
        {field('scope', 'Scope', 160)}
        {field('goal', 'Objective', 160)}
        {field('challenge', 'Challenge', 6000, { area: true })}
        {field('approach', 'Approach', 6000, { area: true })}
        {field('steps', 'Steps, one per line', 3000, { area: true, value: entry.steps?.join('\n') })}
        {field('deliverables', 'Deliverables, one per line', 3000, { area: true, value: entry.deliverables?.join('\n') })}
        {field('review', 'Results or measurement plan', 6000, { area: true })}
        {field('resultLabel', 'Highlighted result label', 120)}
        {field('resultValue', 'Highlighted result value', 80)}
        {field('evidenceNote', 'Evidence source, reporting period and context', 1800, { area: true })}
        {entry.evidenceImage && <img className="admin-cover" src={entry.evidenceImage} alt={entry.evidenceAlt || 'Current evidence'} />}
        <label>Approved evidence image<input name="evidenceImage" type="file" accept="image/jpeg,image/png,image/webp" /></label>
        {field('evidenceAlt', 'Evidence image alt text', 200)}
        <label className="admin-check"><input type="checkbox" name="sample" defaultChecked={entry.sample ?? true} /> Fictional sample</label>
      </>}
    </fieldset>
    <fieldset><legend>Internal links</legend>
      <label>Related service<select name="service" defaultValue={services.some(({ slug }) => slug === service) ? service : ''}>
        <option value="">{kind === 'blog' ? 'No related service' : 'Choose a service before publishing'}</option>
        {services.map(({ slug, title }) => <option key={slug} value={slug}>{title}</option>)}
      </select></label>
      {[0, 1, 2].map(index => <label key={index}>Related entry {index + 1}
        <select name="relatedEntries" defaultValue={entry.relatedEntries?.[index] || ''}>
          <option value="">No entry selected</option>
          <optgroup label="Blog posts">{linkOptions.filter(option => option.kind === 'blog').map(option => <option key={option.key} value={option.key}>{option.title}</option>)}</optgroup>
          <optgroup label="Case studies">{linkOptions.filter(option => option.kind === 'case-study').map(option => <option key={option.key} value={option.key}>{option.title}</option>)}</optgroup>
        </select>
      </label>)}
    </fieldset>
    <fieldset><legend>Image and search preview</legend>
      {entry.image && <img className="admin-cover" src={entry.image} alt={entry.alt || ''} />}
      <label>Cover and social image (JPEG, PNG or WebP)<input name="image" type="file" accept="image/jpeg,image/png,image/webp" /></label>
      <p className="admin-field-note">Use up to 3 MB total across image uploads. A published entry needs a cover and descriptive alt text.</p>
      {field('alt', 'Image alt text', 200, { required: false })}
      {field('seoTitle', 'SEO title (defaults to heading)', 100, { required: false })}
      {field('seoDescription', 'SEO description (defaults to summary)', 250, { area: true, required: false })}
      <div className="admin-search-preview" aria-label="Search snippet preview">
        <small>Search preview</small>
        <strong>{title} | {company.name}</strong>
        <span>/{kind}/{preview.slug || 'your-slug'}/</span>
        <p>{description}</p>
      </div>
      <label className="admin-check"><input type="checkbox" name="noindex" defaultChecked={entry.noindex} /> Exclude from search indexing</label>
    </fieldset>
    <div className="admin-actions"><button className="story-action" disabled={pending}>{pending ? 'Saving…' : 'Save entry'}</button><a className="admin-text" href="/admin/">Cancel</a></div>
  </form>;
}
