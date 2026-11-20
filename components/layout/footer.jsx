import { company } from '../../content/company';
import { services } from '../../content/services';
import { insights } from '../../content/insights';

const navigation = [
  ['Company', [['Home', '/'], ['About', '/about/'], ['Industries', '/industries/'], ['Contact', '/contact/']]],
  ['Services', services.map(({ slug, title }) => [title, `/services/${slug}/`])],
  ['Resources', [
    ['Blog', '/blog/'],
    ['Local SEO checklist', insights[0].href],
    ['FAQs', '/#faq'],
    ['Privacy policy', 'https://www.msdm.in/privacy-policy'],
  ]],
];

export default function Footer() {
  return (
    <footer className="footer site-footer">
      <div className="closing-wrap">
        <div className="site-footer-grid">
          <div className="footer-updates" data-stagger>
            <h2 data-reveal="text">Stay up to date with MSDM</h2>
            <a className="footer-read" href="/blog/" data-reveal="up">Read our latest articles <span aria-hidden="true">↗</span></a>
            <div className="footer-social" aria-label="Social links" data-reveal="fade">
              <a href="https://www.linkedin.com/in/malathy-m-suresh-27b00751/" aria-label="LinkedIn">in</a>
              <a href="https://www.instagram.com/msdigitalmediamarketing/" aria-label="Instagram">ig</a>
              <a href="https://www.facebook.com/profile.php?id=61558578742946" aria-label="Facebook">f</a>
            </div>
          </div>
          {navigation.map(([label, links]) => (
            <nav key={label} aria-label={`Footer ${label}`} data-reveal="up">
              <h3>{label}</h3>
              <ul>{links.map(([name, href]) => <li key={href}><a href={href}>{name}</a></li>)}</ul>
            </nav>
          ))}
        </div>
        <a href="/" className="footer-wordmark" aria-label="MS Digital Media home" data-reveal="text">{company.name}</a>
        <div className="site-footer-legal">
          <span>© {company.name}</span>
          <a href="https://www.msdm.in/privacy-policy">Privacy policy</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
