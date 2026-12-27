'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite } from './Site';

export function Brand() {
  const { t } = useSite();
  return (
    <Link href="/" className="brand">
      <span className="brand-stack">
        <span className="brand-name">Selim Yalçın</span>
        <span className="brand-tag">{t.role}</span>
      </span>
    </Link>
  );
}

export default function Header({ articles }: { articles: boolean }) {
  const { lang, setLang, mode, setMode, t } = useSite();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menü; sayfa değişince, Esc tuşuyla veya dışına dokununca kapanır.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onPointer = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const links = [
    ['/', t.nav.home],
    ['/ozgecmis/', t.nav.cv],
    ['/arabuluculuk/', t.nav.mediation],
    ['/avukatlik/', t.nav.law],
    ...(articles ? [['/yazilar/', t.nav.articles]] : []),
    ['/iletisim/', t.nav.contact],
  ].map(([href, label]) => (
    <li key={href}>
      <Link href={href} className={isActive(href) ? 'active' : undefined} aria-current={pathname === href ? 'page' : undefined}>
        {label}
      </Link>
    </li>
  ));

  return (
    <header ref={header} className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap">
        <Brand />
        <ul className="nav-list">{links}</ul>

        <div className="header-tools">
          <div className="lang-toggle" role="group" aria-label={t.language}>
            {(['tr', 'en'] as const).map((code) => (
              <button key={code} type="button" className={lang === code ? 'active' : undefined} aria-pressed={lang === code} onClick={() => setLang(code)}>
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="icon-btn" aria-label={t.theme} onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>
            {mode === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5z" />
              </svg>
            )}
          </button>
          <button type="button" className="icon-btn menu-toggle" aria-label={t.menu} aria-expanded={open} aria-controls="mobil-menu" onClick={() => setOpen((v) => !v)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M6 18L18 6' : 'M4 7h16M4 12h16M4 17h16'} strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobil-menu" className={`mobile-nav${open ? ' open' : ''}`} aria-label={t.menu} onClick={() => setOpen(false)}>
        <ul>{links}</ul>
      </nav>
    </header>
  );
}
