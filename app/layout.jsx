import { siteUrl, indexable } from '../lib/seo';
import Navbar from '../components/layout/navbar';
import Footer from '../components/layout/footer';
import WhatsAppShortcut from '../components/layout/whatsapp-shortcut';
import SiteInteractions from '../components/behavior/site-interactions';
import { company } from '../content/company';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/dm-sans';
import '../styles/site.css';
import '../styles/pages.css';
import '../styles/growth.css';
import '../styles/navbar.css';
import '../styles/home-sections.css';
import '../styles/motion.css';
import '../styles/showcase.css';
import '../styles/home-stories.css';
import '../styles/closing-sections.css';
import '../styles/service-hero.css';
import '../styles/service-sections.css';
import '../styles/about.css';
import '../styles/stories.css';
import '../styles/whatsapp-shortcut.css';

export const metadata = {
  title: { default: company.name, template: `%s | ${company.name}` },
  metadataBase: new URL(siteUrl),
  robots: { index: indexable, follow: true },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport = { themeColor: '#191514' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body id="top">
        <a href="#main" className="skip">Skip to content</a>
        <div className="scroll-progress" aria-hidden="true" />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppShortcut />
        <SiteInteractions />
      </body>
    </html>
  );
}
