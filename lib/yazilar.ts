import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { parse } from 'yaml';
import KANUNLAR from '@/yazi-sistemi/kanunlar.json';

const KLASOR = path.join(process.cwd(), 'content/yazilar');
const DOGRULAMA = path.join(process.cwd(), 'yazi-sistemi/dogrulama');

// Yayında yalnızca onaylanan ve onaydan sonra tek harfi değişmemiş yazılar çıkar.
// Taslaklar yalnızca önizlemede ve yerelde görünür.
const TASLAK_GOSTER = process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development' || process.env.TASLAK === '1';

export interface Yazi {
  slug: string;
  baslik: string;
  ozet: string;
  kategori: string;
  kontrol: string;
  onayli: boolean;
  html: string;
  dayanaklar: string[];
}

export const KATEGORILER = ['Kira', 'Aile', 'İş', 'Miras', 'İcra', 'Tüketici', 'Gayrimenkul', 'Trafik', 'Ceza', 'Kişisel Veriler', 'Arabuluculuk'];

// Tablo, dar ekranda sayfayı taşırmasın diye kendi kutusuna alınır. "m." ile madde numarası aynı satırda kalır.
const bitisik = (metin: string) => metin.replace(/\bm\. (?=\d)/g, 'm.\u00a0');
const htmlYap = (govde: string) =>
  bitisik(marked.parse(govde, { async: false }) as string)
    .replaceAll('<table>', '<div class="table-wrap"><table>')
    .replaceAll('</table>', '</table></div>');

const json = (dosya: string) => (fs.existsSync(dosya) ? JSON.parse(fs.readFileSync(dosya, 'utf8')) : null);

function dayanakListesi(govde: string, slug: string): string[] {
  const maddeler = new Map<string, Set<string>>();
  for (const [, ic] of govde.matchAll(/\(([^()]*\bm\. ?\d[^()]*)\)/g)) {
    for (const parca of ic.split(';')) {
      const m = parca.trim().match(/^(.+?)( geçici| ek)? m\. ?(.+)$/);
      if (!m) continue;
      const liste = maddeler.get(m[1]) ?? new Set<string>();
      m[3].split(/,| ve /).forEach((x) => liste.add(`${m[2] ? `${m[2].trim()} ` : ''}${x.trim()}`));
      maddeler.set(m[1], liste);
    }
  }
  const kanunlar = [...maddeler].map(([kisa, liste]) => {
    const kanun = (KANUNLAR as Record<string, { no: number; ad: string }>)[kisa];
    const sirali = [...liste].sort((a, b) => a.localeCompare(b, 'tr', { numeric: true }));
    return `${kanun ? `${kanun.no} sayılı ${kanun.ad}` : kisa}, m. ${sirali.join(', ')}`;
  });
  const kararlar = (json(path.join(DOGRULAMA, `${slug}.json`))?.kararlar ?? []).map(
    (k: { mahkeme: string; esas: string; karar: string; tarih: string }) => `${k.mahkeme}, E. ${k.esas}, K. ${k.karar}, ${k.tarih}`,
  );
  return [...kanunlar, ...kararlar];
}

function oku(slug: string, onaylar: Record<string, { ozet: string }>): Yazi {
  const ham = fs.readFileSync(path.join(KLASOR, `${slug}.md`), 'utf8');
  const parcalar = ham.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!parcalar) throw new Error(`${slug}.md üst bilgisi okunamadı`);
  const bilgi = parse(parcalar[1]);
  const govde = parcalar[2].trim();
  return {
    slug,
    baslik: bilgi.baslik,
    ozet: bilgi.ozet,
    kategori: bilgi.kategori,
    kontrol: String(bilgi.kontrol),
    onayli: onaylar[slug]?.ozet === createHash('sha256').update(ham).digest('hex'),
    html: htmlYap(govde),
    dayanaklar: dayanakListesi(govde, slug).map(bitisik),
  };
}

export function yazilar(): Yazi[] {
  const onaylar = json(path.join(KLASOR, 'onay.json')) ?? {};
  return fs
    .readdirSync(KLASOR)
    .filter((dosya) => dosya.endsWith('.md'))
    .map((dosya) => oku(dosya.slice(0, -3), onaylar))
    .filter((yazi) => yazi.onayli || TASLAK_GOSTER)
    .sort((a, b) => a.baslik.localeCompare(b.baslik, 'tr'));
}

export const tarihYaz = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });
