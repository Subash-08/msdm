'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

import { services } from '../../content/services';
import { company } from '../../content/company';

const pages = [['/blog/', 'Blog'], ['/contact/', 'Contact']];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const header = useRef(null);
  const menu = useRef(null);
  const servicesMenu = useRef(null);
  const servicesToggle = useRef(null);
  const hoverClose = useRef(null);

  useEffect(() => {
    function closeOutside(event) {
      if (!servicesMenu.current.contains(event.target)) servicesMenu.current.open = false;
      if (!header.current.contains(event.target)) setMobileOpen(false);
    }

    function dismiss(event) {
      if (event.key !== 'Escape') return;
      if (servicesMenu.current.open) {
        servicesMenu.current.open = false;
        servicesToggle.current.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        menu.current.focus();
      }
    }

    document.addEventListener('click', closeOutside);
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('click', closeOutside);
      document.removeEventListener('keydown', dismiss);
      clearTimeout(hoverClose.current);
    };
  }, [mobileOpen]);

  function toggleMobile() {
    if (mobileOpen) servicesMenu.current.open = false;
    setMobileOpen(!mobileOpen);
  }

  function closeNavigation() {
    clearTimeout(hoverClose.current);
    servicesMenu.current.open = false;
    setMobileOpen(false);
  }

  function pageLink(href, label) {
    const current = pathname === href || (['/blog/', '/case-study/'].includes(href) && pathname.startsWith(href));
    return <Link key={href} href={href} onNavigate={closeNavigation} aria-current={current ? 'page' : undefined}>{label}</Link>;
  }

  function openOnHover(event) {
    if (event.pointerType !== 'mouse' || !matchMedia('(min-width: 701px) and (hover: hover)').matches) return;
    clearTimeout(hoverClose.current);
    servicesMenu.current.open = true;
  }

  function closeAfterHover(event) {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(hoverClose.current);
    hoverClose.current = setTimeout(() => {
      const dropdown = servicesMenu.current;
      if (dropdown && !dropdown.contains(document.activeElement)) dropdown.open = false;
    }, 160);
  }

  return (
    <div className="nav-shell">
      <header className="mp-header floating-nav" ref={header}>
        <Link className="nav-brand" href="/" onNavigate={closeNavigation} aria-label="MS Digital Media home" aria-current={pathname === '/' ? 'page' : undefined}>
          <img src="/msdm-icon.png" alt="" width="156" height="177" />
          <span>{company.name}</span>
        </Link>
        <button ref={menu} className="mp-menu" type="button" onClick={toggleMobile} aria-expanded={mobileOpen} aria-controls="site-nav">
          Menu <span aria-hidden="true">{mobileOpen ? '×' : '☰'}</span>
        </button>
        <nav className={mobileOpen ? 'mp-nav open' : 'mp-nav'} id="site-nav" aria-label="Main navigation">
          {pageLink('/about/', 'About')}
          {pageLink('/case-study/', 'Case studies')}
          <details
            ref={servicesMenu}
            className="mp-services"
            data-current={pathname.startsWith('/services/') || undefined}
            onPointerEnter={openOnHover}
            onPointerLeave={closeAfterHover}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
                event.currentTarget.open = false;
              }
            }}
          >
            <summary ref={servicesToggle}>Services <span className="mp-chevron" aria-hidden="true" /></summary>
            <div className="mp-mega">
              <div className="mp-mega-intro">
                <p>Digital marketing</p>
                <strong>Find the right service.</strong>
                <Link href="/services/" onNavigate={closeNavigation} aria-current={pathname === '/services/' ? 'page' : undefined}>View all services ↗</Link>
              </div>
              <div className="mp-mega-links">
                {services.map(({ slug, title, navDescription }) => {
                  const href = '/services/' + slug + '/';
                  return (
                    <Link key={slug} className="mp-mega-item" href={href} onNavigate={closeNavigation} aria-current={pathname === href ? 'page' : undefined}>
                      <span><strong>{title}</strong><small>{navDescription}</small></span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </details>
          {pages.map(([href, label]) => pageLink(href, label))}
          <Link className="nav-mobile-cta" href="/contact/" onNavigate={closeNavigation}>Get in Touch ↗</Link>
        </nav>
        <div className="mp-header-action"><Link className="pill nav-cta" href="/contact/" onNavigate={closeNavigation}>Get in Touch <span aria-hidden="true">↗</span></Link></div>
      </header>
    </div>
  );
}
