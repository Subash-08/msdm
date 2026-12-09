import { notFound } from 'next/navigation';
import { requireAdmin } from '../../../../../lib/auth';
import { services } from '../../../../../content/services';
import Editor from '../../../../../components/admin/editor';
import { loadEditorialLinkOptions } from '../../../../../lib/editorial-links';

export default async function Page({ params }) {
  const database = await requireAdmin();
  const { kind, slug } = await params;
  if (!['blog', 'case-study'].includes(kind)) notFound();
  const entry = await database.collection('entries').findOne({ kind, slug }, { projection: { _id: 0 } });
  if (!entry) notFound();
  const linkOptions = await loadEditorialLinkOptions(database, kind + '/' + slug);
  return <><h1>Edit {kind === 'blog' ? 'article' : 'case study'}</h1><Editor kind={kind} entry={entry} services={services} linkOptions={linkOptions} /></>;
}
