import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { tarihYaz, yazilar } from '@/lib/yazilar';

export const dynamicParams = false;

// Statik çıktı en az bir adres istediği için yayımlanmış yazı yokken boş bir adres üretilir.
export function generateStaticParams() {
  const liste = yazilar().map(({ slug }) => ({ slug }));
  return liste.length ? liste : [{ slug: 'yok' }];
}

const bul = (slug: string) => yazilar().find((yazi) => yazi.slug === slug);

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const yazi = bul(params.slug);
  if (!yazi) return { robots: { index: false } };
  return { title: yazi.baslik, description: yazi.ozet, ...(yazi.onayli ? {} : { robots: { index: false } }) };
}

export default function YaziPage({ params }: { params: { slug: string } }) {
  const yazi = bul(params.slug);
  if (!yazi) notFound();
  const benzer = yazilar().filter((y) => y.kategori === yazi.kategori && y.slug !== yazi.slug).slice(0, 4);
  return (
    <article className="page-root" lang="tr">
      <header className="hero">
        <div className="wrap">
          <div className="eyebrow">{yazi.kategori}{yazi.onayli ? '' : ' · Taslak, yayımlanmadı'}</div>
          <h1 className="h-display article-title">{yazi.baslik}</h1>
          <p className="lede article-lede">{yazi.ozet}</p>
        </div>
      </header>
      <div className="section">
        <div className="wrap article-grid">
          <div className="article" dangerouslySetInnerHTML={{ __html: yazi.html }} />
          <aside className="article-side">
            <h2 className="label">Dayanaklar</h2>
            <ul>{yazi.dayanaklar.map((d) => <li key={d}>{d}</li>)}</ul>
            <h2 className="label">Mevzuat kontrolü</h2>
            <p>{tarihYaz(yazi.kontrol)}</p>
            <p>Bu yazı genel bilgi verir. Somut bir olay için hukuki görüş yerine geçmez.</p>
            {benzer.length > 0 && (
              <>
                <h2 className="label">Aynı konuda</h2>
                <ul>{benzer.map((y) => <li key={y.slug}><Link href={`/yazilar/${y.slug}/`}>{y.baslik}</Link></li>)}</ul>
              </>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
