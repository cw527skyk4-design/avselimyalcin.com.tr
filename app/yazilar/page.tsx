import type { Metadata } from 'next';
import Link from 'next/link';
import { KATEGORILER, yazilar } from '@/lib/yazilar';

export const metadata: Metadata = {
  title: 'Yazılar',
  description: 'Kira, aile, iş, miras, icra ve tüketici hukukunda sık sorulan konular; dayanak kanun maddeleriyle.',
  ...(yazilar().length ? {} : { robots: { index: false } }),
};

export default function YazilarPage() {
  const hepsi = yazilar();
  const gruplar = KATEGORILER.map((ad) => ({ ad, liste: hepsi.filter((y) => y.kategori === ad) })).filter((g) => g.liste.length);
  return (
    <div className="page-root" lang="tr">
      <section className="hero">
        <div className="wrap">
          <h1 className="h-display title-xl reveal">Yazılar</h1>
          <p className="lede reveal" data-delay="1">
            {hepsi.length ? 'Sık sorulan hukuki konular, dayanak kanun maddeleriyle.' : 'Henüz yayımlanmış yazı yok.'}
          </p>
        </div>
      </section>
      {gruplar.map(({ ad, liste }) => (
        <section key={ad} className="section section-list">
          <div className="wrap">
            <h2 className="h-display section-title">{ad}</h2>
            <div className="editorial-list">
              {liste.map((yazi, i) => (
                <Link key={yazi.slug} className="row" href={`/yazilar/${yazi.slug}/`}>
                  <span className="num">{String(i + 1).padStart(2, '0')} /</span>
                  <span className="ttl">{yazi.baslik}</span>
                  <span className="desc">{yazi.ozet}</span>
                  <span className="arrow-r" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
