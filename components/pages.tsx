'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { CONTACT } from '@/content/site';
import { NoSplit, useSite } from './Site';

const no = (i: number) => String(i + 1).padStart(2, '0');

export function HomePage() {
  const { lang, t } = useSite();
  const [avukat, arabulucu] = t.registry;
  return (
    <div className="page-root">
      <section className="hero">
        <div className="wrap">
          <div className="hero-meta">
            <div className="meta-item reveal"><span>{avukat[0]}</span><span className="v">{avukat[1]}</span></div>
            <div className="meta-item meta-center reveal" data-delay="1"><span>{arabulucu[0]}</span><span className="v">{arabulucu[1]}</span></div>
            <div className="meta-item meta-right reveal" data-delay="2"><span>{t.home.location[0]}</span><span className="v">{t.home.location[1]}</span></div>
          </div>

          <h1 className="h-display hero-name">
            <span className="row reveal">{t.home.first}</span>{' '}
            <span className="row reveal" data-delay="1"><span className="ital">{t.home.last}</span></span>
          </h1>

          <div className="hero-foot">
            <p className="lede reveal" data-delay="2">{t.home.lede}</p>
            <div className="reveal" data-delay="3">
              <div className="label">{t.home.office}</div>
              <p className="hero-contact lines"><NoSplit>{CONTACT.address[lang]}</NoSplit></p>
              <a className="hero-contact" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h-display section-title reveal">{t.home.areas}</h2>
          <div className="editorial-list reveal" data-delay="1">
            {t.home.rows.map(([href, title, desc], i) => (
              <Link key={title} className="row" href={href}>
                <span className="num">{no(i)} /</span>
                <span className="ttl">{title}</span>
                <span className="desc">{desc}</span>
                <span className="arrow-r" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function CVPage() {
  const { t } = useSite();
  const { cv } = t;
  const titles = [cv.aboutTitle, cv.educationTitle, cv.certificatesTitle, cv.areasTitle];
  const [active, setActive] = useState(0);
  const blocks = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(blocks.current.indexOf(entry.target as HTMLElement));
        });
      },
      { rootMargin: '-30% 0px -55% 0px' },
    );
    blocks.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const block = (i: number, children: ReactNode) => (
    <section ref={(el) => { blocks.current[i] = el; }} className="cv-block reveal">
      <div className="eyebrow">{no(i)}</div>
      <h2 className="h-display">{titles[i]}</h2>
      {children}
    </section>
  );

  return (
    <div className="page-root">
      <section className="hero">
        <div className="wrap">
          <h1 className="h-display title-lg reveal">{cv.title}</h1>
          <p className="lede reveal" data-delay="1">{cv.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap cv-grid">
          <nav className="toc" aria-label={cv.contents}>
            <h2>{cv.contents}</h2>
            <ol>
              {titles.map((title, i) => (
                <li key={title} className={active === i ? 'active' : undefined}>
                  <button type="button" onClick={() => blocks.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                    {no(i)} · {title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div>
            {block(0, cv.about.map((p) => <p key={p} className="cv-text">{p}</p>))}
            {block(1, (
              <ul className="cv-rows">
                {cv.education.map(([school, programme, year]) => (
                  <li key={programme} className="cv-school">
                    <span className="font-mono">{year}</span>
                    <div><strong>{school}</strong><span>{programme}</span></div>
                  </li>
                ))}
              </ul>
            ))}
            {block(2, (
              <ul className="cv-rows">
                {cv.certificates.map((item) => <li key={item} className="cv-item">{item}</li>)}
              </ul>
            ))}
            {block(3, (
              <ul className="cv-rows cv-areas">
                {cv.areas.map((area, i) => (
                  <li key={area}><span className="font-mono">{no(i)}</span>{area}</li>
                ))}
              </ul>
            ))}
          </div>

          <aside className="cv-side">
            <h2 className="label">{cv.languagesTitle}</h2>
            <ul>{cv.languages.map((item) => <li key={item}>{item}</li>)}</ul>
          </aside>
        </div>
      </section>
    </div>
  );
}

function AreaPage({ page }: { page: { eyebrow: string; title: string; lede: string; listTitle: string; rows: string[][] } }) {
  return (
    <div className="page-root">
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow reveal">{page.eyebrow}</div>
          <h1 className="h-display title-xl reveal" data-delay="1">{page.title}</h1>
          <p className="lede reveal" data-delay="2">{page.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h-display section-title reveal">{page.listTitle}</h2>
          <div className="editorial-list reveal" data-delay="1">
            {page.rows.map(([title, desc], i) => (
              <div key={title} className="row">
                <span className="num">{no(i)} /</span>
                <span className="ttl">{title}</span>
                <span className="desc">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function MediationPage() {
  return <AreaPage page={useSite().t.mediation} />;
}

export function LawPage() {
  return <AreaPage page={useSite().t.law} />;
}

export function ContactPage() {
  const { lang, t } = useSite();
  const rows: [string, string, string?][] = [
    [t.contact.office, CONTACT.address[lang]],
    [t.contact.phone, CONTACT.phone, `tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`],
    [t.contact.email, CONTACT.email, `mailto:${CONTACT.email}`],
    [t.contact.kep, CONTACT.kep],
    ...t.registry.map(([label, value]): [string, string] => [label, value]),
  ];
  return (
    <div className="page-root">
      <section className="hero">
        <div className="wrap">
          <h1 className="h-display title-xl reveal">{t.contact.title}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <dl className="contact-list reveal">
            {rows.filter(([, value]) => value).map(([label, value, href]) => (
              <div key={label}>
                <dt className="label">{label}</dt>
                <dd className="lines">{href ? <a href={href}>{value}</a> : <NoSplit>{value}</NoSplit>}</dd>
              </div>
            ))}
          </dl>
          <p className="contact-note reveal">
            <Link href="/aydinlatma-metni/">{t.contact.notice}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export function NoticePage() {
  const { t } = useSite();
  return (
    <div className="page-root">
      <section className="hero">
        <div className="wrap">
          <h1 className="h-display title-lg reveal">{t.notice.title}</h1>
          <p className="lede reveal" data-delay="1">{t.notice.lede}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap notice">
          {t.notice.sections.map(([title, ...paragraphs]) => (
            <section key={title} className="reveal">
              <h2 className="h-display">{title}</h2>
              {paragraphs.map((p) => <p key={p}><NoSplit>{p}</NoSplit></p>)}
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  const [title, text, back] = useSite().t.notFound;
  return (
    <div className="page-root">
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow">404</div>
          <h1 className="h-display title-lg">{title}</h1>
          <p className="lede">{text}</p>
          <Link href="/" className="text-link">{back}</Link>
        </div>
      </section>
    </div>
  );
}
