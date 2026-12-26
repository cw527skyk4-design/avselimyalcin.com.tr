#!/usr/bin/env node
// Yazı sistemi. Kullanım:
//   node yazi-sistemi/sistem.mjs durum [paket]      paketlerin durumu; paket adıyla tek tek konular
//   node yazi-sistemi/sistem.mjs madde TBK 352      maddenin resmî metni (mevzuat.gov.tr)
//   node yazi-sistemi/sistem.mjs kontrol [slug…]    yazıları denetler
//   node yazi-sistemi/sistem.mjs ikinci-okuma <okuyan> slug…   yazıyı baştan kontrol eden, yazmayan oturum
//   node yazi-sistemi/sistem.mjs onayla slug…       YALNIZCA site sahibi açıkça onayladığında
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const KOK = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const yol = (...p) => path.join(KOK, ...p);
const json = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const YAZILAR = yol('content/yazilar');
const ONAY = path.join(YAZILAR, 'onay.json');
const KONULAR = yol('yazi-sistemi/konular.json');
const KANUNLAR = json(yol('yazi-sistemi/kanunlar.json'));
const ozetle = (metin) => createHash('sha256').update(metin).digest('hex');

// ---- Resmî metin ----
const onbellek = path.join(os.tmpdir(), 'mevzuat-metinleri');
const metinler = new Map();

function kanunMetni(kisa) {
  if (metinler.has(kisa)) return metinler.get(kisa);
  const k = KANUNLAR[kisa];
  if (!k) throw new Error(`"${kisa}" kanunlar.json dosyasında yok`);
  fs.mkdirSync(onbellek, { recursive: true });
  const pdf = path.join(onbellek, `${k.no}.pdf`);
  const eski = !fs.existsSync(pdf) || Date.now() - fs.statSync(pdf).mtimeMs > 12 * 3600e3;
  if (eski) {
    const url = `https://www.mevzuat.gov.tr/mevzuatmetin/1.${k.tertip}.${k.no}.pdf`;
    execFileSync('curl', ['-sSfL', '--retry', '3', '-m', '90', '-A', 'Mozilla/5.0', '-o', pdf, url]);
  }
  const metin = execFileSync('pdftotext', ['-layout', pdf, '-'], { maxBuffer: 1 << 28 }).toString();
  metinler.set(kisa, metin);
  return metin;
}

function maddeMetni(kisa, madde) {
  const t = kanunMetni(kisa);
  const [, tur = '', no] = madde.match(/^(geçici |ek )?(.+)$/);
  const on = tur === 'geçici ' ? '(?:GEÇİCİ|Geçici)[ \\t]+' : tur === 'ek ' ? '(?:EK|Ek)[ \\t]+' : '';
  const bas = new RegExp(`(?:^|\\n)[ \\t\\f]*${on}(?:Madde|MADDE)[ \\t]+${no.replace('/', '\\/')}[ \\t]*[-–—]`).exec(t);
  if (!bas) return null;
  const kalan = t.slice(bas.index + bas[0].length);
  const son = /\n[ \t\f]*(?:(?:EK|Ek|GEÇİCİ|Geçici)[ \t]+)?(?:Madde|MADDE)[ \t]+\d+(?:\/[A-Za-zÇĞİÖŞÜçğıöşü])?[ \t]*[-–—]/.exec(kalan);
  return (bas[0] + (son ? kalan.slice(0, son.index) : kalan)).trim();
}

const sade = (s) => s.replace(/[“”"’‘']/g, "'").replace(/[-‐]\s*\n\s*/g, '').replace(/\s+/g, ' ').trim();

// ---- Atıflar: (TBK m. 350, 352; HUAK m. 18/B) ----
export function atiflar(metin) {
  const bulunan = [];
  for (const [, ic] of metin.matchAll(/\(([^()]*\bm\. ?\d[^()]*)\)/g)) {
    for (const parca of ic.split(';')) {
      const p = parca.trim().match(/^(.+?)( geçici| ek)? m\. ?(.+)$/);
      if (!p) { bulunan.push({ hata: parca.trim() }); continue; }
      const m = [p[0], p[1], p[3]], tur = p[2] ? `${p[2].trim()} ` : '';
      for (const no of m[2].split(/,| ve /)) {
        const aralik = no.trim().match(/^(\d+)[–-](\d+)$/);
        const liste = aralik ? Array.from({ length: aralik[2] - aralik[1] + 1 }, (_, i) => String(+aralik[1] + i)) : [no.trim()];
        for (const x of liste) {
          const madde = x.match(/^\d+(?:\/[A-Za-zÇĞİÖŞÜçğıöşü](?![A-Za-zÇĞİÖŞÜçğıöşü]))?/)?.[0];
          bulunan.push(madde ? { kanun: m[1].trim(), madde: tur + madde } : { hata: parca.trim() });
        }
      }
    }
  }
  return bulunan;
}

// ---- Denetim ----
const YASAK = [
  [/\b(bize ulaş|iletişime geç|bizi ara|hemen ara|randevu al|danışmanlık al|destek al(abilir|ın))/i, 'çağrı ifadesi'],
  [/\b(büromuz|ofisimiz|müvekkil(im|lerim)|davalarımız|ekibimiz)/i, 'büro tanıtımı'],
  [/\b(uzman avukat|en iyi|başarılı avukat|deneyimli avukat|alanında uzman)/i, 'övgü veya uzmanlık iddiası'],
  [/\bavukat(a|tan)? (tut|başvur|danış)/i, 'avukata yönlendirme'],
  [/(https?:\/\/|www\.)/i, 'dış bağlantı'],
  [/<[a-z][^>]*>/i, 'HTML etiketi'],
  [/^# /m, 'birinci düzey başlık (başlık üst bilgide)'],
  [/\b(kesin kazan|garanti eder|yüzde yüz)/i, 'sonuç vaadi'],
  [/\b(\d+(\/[A-Z])?)\. ?madde|madde \d/i, 'atıf biçimi "(TBK m. 352)" olmalı'],
];

export function oku(slug) {
  const ham = fs.readFileSync(path.join(YAZILAR, `${slug}.md`), 'utf8');
  const m = ham.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('üst bilgi okunamadı');
  return { ham, bilgi: parse(m[1]), govde: m[2].trim() };
}

function denetle(slug) {
  const hata = [];
  const { bilgi, govde } = oku(slug);
  const konu = json(KONULAR).find((k) => k.slug === slug);
  if (!konu) hata.push('konular.json içinde yok');
  else if (konu.kategori !== bilgi?.kategori) hata.push(`kategori "${konu.kategori}" olmalı`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) hata.push('dosya adı küçük harf, rakam ve tire olmalı');
  for (const alan of ['baslik', 'ozet', 'kategori', 'kontrol']) if (!bilgi?.[alan]) hata.push(`üst bilgide "${alan}" yok`);
  if (bilgi?.baslik?.length > 70) hata.push(`başlık uzun (${bilgi.baslik.length})`);
  if (bilgi?.ozet && (bilgi.ozet.length < 90 || bilgi.ozet.length > 170)) hata.push(`özet 90–170 karakter olmalı (${bilgi.ozet.length})`);
  const kelime = govde.split(/\s+/).length;
  if (kelime < 350 || kelime > 1400) hata.push(`uzunluk 350–1400 kelime olmalı (${kelime})`);
  if ((govde.match(/^## /gm) || []).length < 3) hata.push('en az üç ara başlık olmalı');
  for (const [desen, ad] of YASAK) {
    const b = `${bilgi?.baslik}\n${bilgi?.ozet}\n${govde}`.match(desen);
    if (b) hata.push(`${ad}: "${b[0].trim()}"`);
  }

  const dosya = yol('yazi-sistemi/dogrulama', `${slug}.json`);
  if (!fs.existsSync(dosya)) return [...hata, 'doğrulama dosyası yok'];
  const { yazan, iddialar = [], kararlar = [] } = json(dosya);
  if (!yazan) hata.push('doğrulama dosyasında "yazan" yok');
  const kanitli = new Set();
  for (const [i, d] of iddialar.entries()) {
    const yer = `iddia ${i + 1} (${d.kanun} m. ${d.madde})`;
    if (!d.iddia || !d.alinti?.length) { hata.push(`${yer}: iddia veya alıntı boş`); continue; }
    const resmi = maddeMetni(d.kanun, d.madde);
    if (!resmi) { hata.push(`${yer}: madde resmî metinde bulunamadı`); continue; }
    const tam = sade(resmi);
    const eksik = d.alinti.filter((a) => a.length < 15 || !tam.includes(sade(a)));
    if (eksik.length) hata.push(`${yer}: alıntı resmî metinle eşleşmiyor: "${eksik[0].slice(0, 90)}"`);
    else kanitli.add(`${d.kanun}|${d.madde}`);
  }
  const anilan = atiflar(govde);
  if (!anilan.length) hata.push('hiç madde atfı yok');
  for (const a of anilan) {
    if (a.hata) hata.push(`atıf okunamadı: "${a.hata}"`);
    else if (!KANUNLAR[a.kanun]) hata.push(`bilinmeyen kanun kısaltması: "${a.kanun}"`);
    else if (!kanitli.has(`${a.kanun}|${a.madde}`)) hata.push(`doğrulanmamış atıf: ${a.kanun} m. ${a.madde}`);
  }
  // Karar atıfları: E. ve K. numarası, resmî kaynaktan okunmuş kayıtla eşleşmeli
  for (const [tum, e, k] of govde.matchAll(/E\. ?(\d{4}\/\d+),? K\. ?(\d{4}\/\d+)/g)) {
    const kayit = kararlar.find((x) => x.esas === e && x.karar === k);
    if (!kayit?.kaynak || !kayit?.alinti || !kayit?.okunma) hata.push(`doğrulanmamış karar: ${tum}`);
  }
  if (/\b(Yargıtay|Danıştay|Anayasa Mahkemesi)\b[^.]*\b(karar|içtihat|göre)/i.test(govde) && !kararlar.length) hata.push('mahkemeye atıf var ama karar kaydı yok');
  return [...new Set(hata)];
}

const slugler = () => fs.readdirSync(YAZILAR).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort();
const onaylar = () => (fs.existsSync(ONAY) ? json(ONAY) : {});
const dogrulamaYolu = (slug) => yol('yazi-sistemi/dogrulama', `${slug}.json`);

// Durum dosyalardan türetilir: sira → taslak → hazir (ikinci okuma tamam) → onayli
function durumu(slug) {
  if (!fs.existsSync(path.join(YAZILAR, `${slug}.md`))) return 'sira';
  const ozet = ozetle(oku(slug).ham);
  if (onaylar()[slug]?.ozet === ozet) return 'onayli';
  const d = fs.existsSync(dogrulamaYolu(slug)) ? json(dogrulamaYolu(slug)) : {};
  return d.ikinciOkuma?.ozet === ozet ? 'hazir' : 'taslak';
}

function rapor(slug) {
  let h;
  try { h = denetle(slug); } catch (e) { h = [e.message]; }
  if (h.length) { console.log(`✗ ${slug}\n   - ${h.join('\n   - ')}`); process.exitCode = 1; }
  return !h.length;
}

// ---- Komutlar ----
const [komut, ...arg] = process.argv.slice(2);
if (komut === 'madde') {
  const gecici = ['geçici', 'ek'].includes(arg.at(-2)) ? `${arg.at(-2)} ` : '';
  const kisa = arg.slice(0, gecici ? -2 : -1).join(' ');
  for (const m of arg.at(-1).split(',')) console.log(maddeMetni(kisa, gecici + m)?.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n') ?? `${kisa} m. ${m} bulunamadı`, '\n');
} else if (komut === 'kontrol') {
  const liste = arg.length ? arg : slugler();
  const temiz = liste.filter(rapor);
  console.log(`${temiz.length}/${liste.length} yazı temiz`);
} else if (komut === 'ikinci-okuma') {
  const [okuyan, ...liste] = arg;
  for (const s of liste) {
    if (!rapor(s)) continue;
    const d = json(dogrulamaYolu(s));
    if (!d.yazan || d.yazan === okuyan) { console.log(`✗ ${s}: yazan oturum kendi yazısını okuyamaz (yazan: ${d.yazan ?? 'yazılmamış'})`); process.exitCode = 1; continue; }
    d.ikinciOkuma = { okuyan, tarih: new Date().toISOString().slice(0, 10), ozet: ozetle(oku(s).ham) };
    fs.writeFileSync(dogrulamaYolu(s), JSON.stringify(d, null, 1) + '\n');
    console.log(`✓ ${s} ikinci okumadan geçti`);
  }
} else if (komut === 'onayla') {
  const o = onaylar();
  for (const s of arg) {
    if (!rapor(s)) continue;
    if (durumu(s) !== 'hazir') { console.log(`✗ ${s} onaylanmadı: durumu "${durumu(s)}"`); process.exitCode = 1; continue; }
    o[s] = { tarih: new Date().toISOString().slice(0, 10), ozet: ozetle(oku(s).ham) };
    console.log(`✓ ${s} onaylandı`);
  }
  fs.writeFileSync(ONAY, JSON.stringify(o, null, 2) + '\n');
} else if (komut === 'durum') {
  const k = json(KONULAR).map((x) => ({ ...x, durum: durumu(x.slug) }));
  const say = (l, d) => l.filter((x) => x.durum === d).length;
  const satir = (ad, l) => `${ad}: sırada ${say(l, 'sira')} · ikinci okuma bekleyen ${say(l, 'taslak')} · onay bekleyen ${say(l, 'hazir')} · onaylı ${say(l, 'onayli')}`;
  const asil = k.filter((x) => !x.yedek && !x.disarida);
  if (arg[0]) for (const x of k.filter((x) => x.paket === arg[0])) console.log(`${x.durum.padEnd(6)} ${x.no}. ${x.slug} | ${x.baslik} | ${x.kategori}${x.yedek ? ' | yedek' : ''}${x.disarida ? ` | dışarıda: ${x.disarida}` : ''}`);
  else {
    console.log(satir('TOPLAM', asil), `· yazılan yedek ${k.filter((x) => x.yedek && x.durum !== 'sira').length}`);
    for (const p of [...new Set(asil.map((x) => x.paket))].sort()) console.log(' ', satir(p, asil.filter((x) => x.paket === p)));
    const o = onaylar();
    for (const s of Object.keys(o)) if (durumu(s) !== 'onayli') console.log(`  DİKKAT: ${s} onaydan sonra değişmiş, yeniden onaylanana kadar yayımlanmaz`);
  }
} else if (komut) {
  console.log('Komutlar: durum, madde, kontrol, ikinci-okuma, onayla');
}
