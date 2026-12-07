import MascotViewer from './mascot-viewer';
import '../../styles/mascot-section.css';
import { company } from '../../content/company';
import '../../styles/partnership.css';

const reasons = [
  { title: 'Business-first strategy', description: 'We choose channels around what you sell and who you want to reach.', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm4 5-2.5 5.5L8 16l2.5-5.5L16 8Z' },
  { title: 'Lead quality reviews', description: 'Your feedback helps us refine targeting and enquiries.', icon: 'M4 4h12v10H9l-5 4V4Zm13 4h3v12l-5-3h-4M8 8h1m3 0h1' },
  { title: 'Clear reporting', description: 'See the calls, messages and enquiries your campaigns generate.', icon: 'M5 3h10l4 4v14H5V3Zm10 0v5h4M9 17v-4m4 4V9m4 8v-6' },
  { title: 'Account ownership', description: 'Keep admin access to your business accounts, with handover agreed in your project scope.', icon: 'M14 4a6 6 0 0 0-5 9l-6 6v2h4v-3h3l3-3a6 6 0 1 0 1-11Zm3 3h.01' },
];

export default function PartnershipReasons({ showMascot = true }) {
  return <section className="partnership-section" id="meet-the-mascot" data-mascot-section="" aria-labelledby="partnership-title">
    <div className="partnership-inner">
      <header className="partnership-heading" data-stagger>
        <p data-reveal="text">Why choose us?</p>
        <h2 id="partnership-title" data-reveal="text">Reasons to partner with{' '}<br />{company.name}</h2>
      </header>
      <div className="partnership-grid" data-stagger>{reasons.map(reason =>
        <article className="partnership-card" key={reason.title} data-reveal="up">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={reason.icon} /></svg>
          <h3>{reason.title}</h3><p>{reason.description}</p>
        </article>
      )}</div>
      {showMascot ? <div className="partnership-mascot"><MascotViewer /></div> : <figure className="partnership-image" data-reveal="image">
        <img src="/growth-workspace.webp" alt="Red-toned illustration of a marketing analytics workspace" width="1681" height="935" loading="lazy" decoding="async" />
        <figcaption><img src="/msdm-icon.png" alt="" width="156" height="177" loading="lazy" /><span>Research. Create. Review.</span></figcaption>
      </figure>}
    </div>
  </section>;
}
