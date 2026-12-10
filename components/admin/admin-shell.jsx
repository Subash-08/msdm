'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navigation = [
  { label: 'Overview', href: '/admin/', icon: '⌂' },
  { label: 'Enquiries', href: '/admin/enquiries/', icon: '✉' },
  { label: 'Blog posts', href: '/admin/content/blog/', kind: 'blog', icon: '≡' },
  { label: 'Case studies', href: '/admin/content/case-study/', kind: 'case-study', icon: '◇' },
];

export default function AdminShell({ children, logout }) {
  const path = usePathname().replace(/\/$/, '') + '/';
  const isLogin = path === '/admin/login/';
  const activeHref = navigation.find(item => item.href === path || (item.kind && (
    path.startsWith('/admin/edit/' + item.kind + '/') || path === '/admin/new/' + item.kind + '/'
  )))?.href;

  return <div className={'editorial-admin admin-workspace' + (isLogin ? ' admin-workspace-login' : '')}>
    <header className="admin-topbar">
      <div className="admin-brand">
        <img src="/favicon.png" alt="" width="36" height="36" />
        <div><strong>MS Digital Media</strong><span>Editorial admin</span></div>
      </div>
      <div className="admin-header-actions">
        <a href="/" className="admin-header-link">View website <span aria-hidden="true">↗</span></a>
        {!isLogin && <form action={logout}><button className="admin-header-link" type="submit">Sign out</button></form>}
      </div>
    </header>
    {!isLogin && <aside className="admin-sidebar">
      <nav aria-label="Admin sections">
        {navigation.map(item => <Link key={item.href} href={item.href} aria-current={activeHref === item.href ? 'page' : undefined}>
          <span aria-hidden="true">{item.icon}</span>{item.label}
        </Link>)}
      </nav>
    </aside>}
    <div className="admin-main">{children}</div>
  </div>;
}
