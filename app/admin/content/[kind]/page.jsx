import { notFound } from 'next/navigation';
import Dashboard from '../../../../components/admin/dashboard';

export default async function Page({ params }) {
  const { kind } = await params;
  if (kind !== 'blog' && kind !== 'case-study') notFound();
  return <Dashboard kind={kind} />;
}
