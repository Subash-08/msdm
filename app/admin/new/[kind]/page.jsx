import { notFound } from 'next/navigation';
import { requireAdmin } from '../../../../lib/auth';
import { services } from '../../../../content/services';
import Editor from '../../../../components/admin/editor';
import { loadEditorialLinkOptions } from '../../../../lib/editorial-links';

export default async function Page({ params }) {
  const database = await requireAdmin();
  const { kind } = await params;
  if (!['blog', 'case-study'].includes(kind)) notFound();
  const linkOptions = await loadEditorialLinkOptions(database);
  return <><h1>{kind === 'blog' ? 'New article' : 'New case study'}</h1><Editor kind={kind} entry={{}} services={services} linkOptions={linkOptions} /></>;
}
