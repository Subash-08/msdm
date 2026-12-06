'use client';

import { startTransition, useActionState } from 'react';
import { saveEntry } from '../../lib/admin-actions';

export default function Editor({ kind, entry, services }) {
  const [state, action, pending] = useActionState(saveEntry.bind(null, kind, entry.slug || null), {});
  function field(name, label, maxLength, { area = false, required = true, value } = {}) {
    const Element = area ? 'textarea' : 'input';
    return <label>{label}<Element name={name} defaultValue={value ?? entry[name] ?? ''} required={required} maxLength={maxLength} /></label>;
  }
  return <form className="admin-form admin-panel" action={action} onSubmit={event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(() => action(form));
  }}>
    <input type="hidden" name="updatedAt" value={entry.updatedAt ? new Date(entry.updatedAt).toISOString() : ""} />
    {state.error && <p role="alert">{state.error}</p>}
    <fieldset><legend>Publication</legend>
      {field('title', 'Heading', 140)}
      {entry.slug ? <p>URL slug <code>{entry.slug}</code></p> : <label>URL slug<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={85} placeholder="example-title" /></label>}
      {field('category', 'Category', 60)}
      {field('description', 'Summary', 350, { area: true })}
      <label>Status<select name="status" defaultValue={entry.status || 'draft'}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
    </fieldset>
    <fieldset><legend>{kind === 'blog' ? 'Article' : 'Case study'}</legend>
      {kind === 'blog' ? <>
        {field('author', 'Author', 100, { required: false, value: entry.author || 'MS Digital Media' })}
        {field('sections', 'Sections — heading on the first line, text below, blank line between sections', 35000, { area: true, value: entry.sections?.map(section => section.heading + '\n' + section.body).join('\n\n') })}
      </> : <>
        {field('name', 'Business or project name', 120)}
        {field('scope', 'Scope', 160)}
        {field('goal', 'Objective', 160)}
        <label>Related service<select name="service" defaultValue={entry.service && !services.some(({ slug }) => slug === entry.service) ? '' : entry.service || 'seo'} required><option value="" disabled>Choose a service</option>{services.map(service => <option key={service.slug} value={service.slug}>{service.title}</option>)}</select></label>
        {field('challenge', 'Challenge', 6000, { area: true })}
        {field('approach', 'Approach', 6000, { area: true })}
        {field('steps', 'Steps, one per line', 3000, { area: true, value: entry.steps?.join('\n') })}
        {field('deliverables', 'Deliverables, one per line', 3000, { area: true, value: entry.deliverables?.join('\n') })}
        {field('review', 'Results or measurement plan', 6000, { area: true })}
        <label className="admin-check"><input type="checkbox" name="sample" defaultChecked={entry.sample ?? true} /> Fictional sample</label>
      </>}
    </fieldset>
    <fieldset><legend>Image and search preview</legend>
      {entry.image && <img className="admin-cover" src={entry.image} alt={entry.alt || ''} />}
      <label>Cover and social image (JPEG, PNG or WebP, up to 3 MB)<input name="image" type="file" accept="image/jpeg,image/png,image/webp" /></label>
      {field('alt', 'Image alt text', 200, { required: false })}
      {field('seoTitle', 'SEO title (defaults to heading)', 100, { required: false })}
      {field('seoDescription', 'SEO description (defaults to summary)', 250, { area: true, required: false })}
      <label className="admin-check"><input type="checkbox" name="noindex" defaultChecked={entry.noindex} /> Exclude from search indexing</label>
    </fieldset>
    <div className="admin-actions"><button className="story-action" disabled={pending}>{pending ? 'Saving…' : 'Save entry'}</button><a className="admin-text" href="/admin/">Cancel</a></div>
  </form>;
}
