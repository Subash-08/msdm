import Link from 'next/link';
import { requireAdmin } from '../../lib/auth';

const collections = {
  blog: { title: 'Blog posts', singular: 'blog post', add: 'New blog post', field: 'Author', key: 'author' },
  'case-study': { title: 'Case studies', singular: 'case study', add: 'New case study', field: 'Project', key: 'name' },
};

const statuses = { published: 'Published', draft: 'Draft', archived: 'Archived' };
const dateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' });

function EntryDate({ value }) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return <time dateTime={date.toISOString()}>{dateFormat.format(date)}</time>;
}

function EntryTable({ kind, rows }) {
  const collection = collections[kind];
  return <section className="admin-table-section" aria-labelledby={'table-title-' + kind}>
    <div className="admin-table-header">
      <div><h2 id={'table-title-' + kind}>{collection.title}</h2><p>{rows.length} {rows.length === 1 ? 'entry' : 'entries'}</p></div>
      <Link className="admin-primary" href={'/admin/new/' + kind + '/'}><span aria-hidden="true">+</span> {collection.add}</Link>
    </div>
    {rows.length ? <div className="admin-table-scroll" tabIndex={0} role="region" aria-labelledby={'table-title-' + kind}>
      <table className="admin-table">
        <thead><tr>
          <th scope="col">Title and slug</th><th scope="col">Status</th><th scope="col">Category</th>
          <th scope="col">{collection.field}</th><th scope="col">Last updated</th><th scope="col">Actions</th>
        </tr></thead>
        <tbody>{rows.map(entry => <tr key={entry.slug}>
          <th scope="row">
            {entry.title}
            <span className="admin-entry-slug">/{entry.kind}/{entry.slug}/</span>
            {entry.sample && <span className="admin-entry-note">Sample</span>}
            {entry.status === 'published' && (entry.sample || entry.noindex) && <span className="admin-entry-note">Excluded from search</span>}
          </th>
          <td><span className="admin-status" data-status={entry.status}>{statuses[entry.status] || 'Unknown'}</span></td>
          <td>{entry.category || '—'}</td>
          <td>{entry[collection.key] || (kind === 'blog' ? 'MS Digital Media' : '—')}</td>
          <td><EntryDate value={entry.updatedAt || entry.publishedAt} /></td>
          <td><div className="admin-row-actions">
            <Link className="admin-edit" href={'/admin/edit/' + entry.kind + '/' + entry.slug + '/'} aria-label={'Edit ' + entry.title}>Edit</Link>
            {entry.status === 'published' && <a href={'/' + entry.kind + '/' + entry.slug + '/'} aria-label={'View ' + entry.title}>View ↗</a>}
          </div></td>
        </tr>)}</tbody>
      </table>
    </div> : <p className="admin-empty">No {collection.title.toLowerCase()} yet. Create your first {collection.singular} to get started.</p>}
  </section>;
}

export default async function Dashboard({ kind }) {
  const database = await requireAdmin();
  const groups = kind ? [kind] : Object.keys(collections);
  const entries = await database.collection('entries').find(
    { kind: { $in: groups } },
    { projection: { _id: 0, title: 1, kind: 1, slug: 1, status: 1, category: 1, author: 1, name: 1, sample: 1, noindex: 1, updatedAt: 1, publishedAt: 1 } },
  ).sort({ updatedAt: -1, publishedAt: -1, title: 1 }).toArray();
  const counts = entries.reduce((total, entry) => {
    if (Object.hasOwn(statuses, entry.status)) total[entry.status]++;
    return total;
  }, { published: 0, draft: 0, archived: 0 });

  return <>
    <div className="admin-dashboard-heading">
      <h1>{kind ? collections[kind].title : 'Content dashboard'}</h1>
      <p>{kind ? 'Review entries, update content and manage publication status.' : 'Manage your blog and case studies in one place.'}</p>
    </div>
    {!kind && <dl className="admin-stats">
      {Object.entries({ 'All entries': entries.length, Published: counts.published, Drafts: counts.draft, Archived: counts.archived }).map(([label, count]) => <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}
    </dl>}
    {groups.map(group => <EntryTable key={group} kind={group} rows={entries.filter(entry => entry.kind === group)} />)}
  </>;
}
