'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { company } from '../../content/company';

export default function WhatsAppShortcut() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector('.hero, .about-hero, .service-hero .growth-visual, .journal-intro') || document.querySelector('main h1')?.closest('section, header');
      const bottom = hero ? hero.getBoundingClientRect().bottom : window.innerHeight - window.scrollY;
      setVisible(bottom <= 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  return <a className={`whatsapp-shortcut${visible ? ' is-visible' : ''}`} href={company.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with MS Digital Media on WhatsApp" tabIndex={visible ? undefined : -1} aria-hidden={!visible}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-4Z" />
      <path fill="currentColor" stroke="none" d="M7.8 6.7c.4-.3 1-.2 1.2.3l.9 1.9c.2.4 0 .8-.4 1.3.6 1.3 1.5 2.2 2.9 2.8.5-.5.8-1 1.3-.8l2 .9c.5.3.6.8.3 1.3-.5 1.2-1.6 1.9-3 1.5-3.3-1-5.9-3.6-6.6-6.3-.3-1.1.4-2.2 1.4-2.9Z" />
    </svg>
    <span>WhatsApp</span>
  </a>;
}
