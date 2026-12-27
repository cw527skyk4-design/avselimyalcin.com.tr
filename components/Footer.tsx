'use client';

import Link from 'next/link';
import { CONTACT } from '@/content/site';
import { Brand } from './Header';
import { NoSplit, useSite } from './Site';

export default function Footer({ articles }: { articles: boolean }) {
  const { lang, t } = useSite();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="grid">
          <div>
            <Brand />
          </div>
          <ul>
            <li><Link href="/ozgecmis/">{t.nav.cv}</Link></li>
            <li><Link href="/arabuluculuk/">{t.nav.mediation}</Link></li>
            <li><Link href="/avukatlik/">{t.nav.law}</Link></li>
            {articles && <li><Link href="/yazilar/">{t.nav.articles}</Link></li>}
            <li><Link href="/iletisim/">{t.nav.contact}</Link></li>
          </ul>
          <ul>
            <li className="lines"><NoSplit>{CONTACT.address[lang]}</NoSplit></li>
            {CONTACT.phone && <li><a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}>{CONTACT.phone}</a></li>}
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
        </div>
        <div className="colophon">
          <span>© Selim Yalçın</span>
          <span>{t.registered}</span>
          <Link href="/aydinlatma-metni/">{t.nav.notice}</Link>
        </div>
      </div>
    </footer>
  );
}
