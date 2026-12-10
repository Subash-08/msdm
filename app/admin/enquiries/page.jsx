import { requireAdmin } from '../../../lib/auth';
import { services } from '../../../content/services';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Website enquiries', robots: { index: false, follow: false } };

const serviceLabels = new Map(services.map(service => [service.enquiry?.value || service.slug, service.enquiry?.label || service.title]));
const dateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' });

export default async function Page() {
  const database = await requireAdmin();
  const enquiries = await database.collection('enquiries').find().sort({ createdAt: -1 }).limit(100).toArray();

  return <section className="admin-table-section" aria-labelledby="enquiries-title">
    <div className="admin-table-header">
      <div><h1 id="enquiries-title">Website enquiries</h1><p>Latest 100 discovery-call requests.</p></div>
    </div>
    {enquiries.length ? <div className="admin-table-scroll" tabIndex={0} role="region" aria-labelledby="enquiries-title">
      <table className="admin-table">
        <thead><tr><th scope="col">Received</th><th scope="col">Contact</th><th scope="col">Service</th><th scope="col">Enquiry</th><th scope="col">Source</th><th scope="col">Status</th></tr></thead>
        <tbody>{enquiries.map(entry => <tr key={entry._id}>
          <td><time dateTime={entry.createdAt.toISOString()}>{dateFormat.format(entry.createdAt)}</time></td>
          <td><strong>{entry.name}</strong>{entry.business && <div>{entry.business}</div>}<div>{entry.phone}</div>{entry.email && <div>{entry.email}</div>}</td>
          <td>{serviceLabels.get(entry.service) || 'Help me choose'}</td>
          <td>{entry.message || '—'}</td>
          <td>{entry.landingPage}<br />{[entry.utmSource, entry.utmMedium, entry.utmCampaign].filter(Boolean).join(' / ')}</td>
          <td>{entry.status === 'new' ? 'New' : entry.status}</td>
        </tr>)}</tbody>
      </table>
    </div> : <p>No website enquiries yet.</p>}
  </section>;
}
