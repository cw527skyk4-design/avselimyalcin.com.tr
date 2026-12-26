# avselimyalcin.com.tr

Next.js ile hazırlanmış statik web sitesi.

## Metinleri değiştirme

Sitedeki bütün Türkçe ve İngilizce metinler tek dosyadadır: `content/site.ts`.

Telefon ve kayıtlı e-posta (KEP) adresi aynı dosyanın başındaki `CONTACT` bölümüne yazılır. Boş bırakılan satır sitede görünmez.

## Klasörler

| Ne | Nerede |
|----|--------|
| Metinler | `content/site.ts` |
| Yazılar | `content/yazilar/`, işleyişi: `yazi-sistemi/README.md` |
| Sayfa düzenleri | `components/pages.tsx` |
| Üst ve alt bölüm | `components/Header.tsx`, `components/Footer.tsx` |
| Renkler ve görünüm | `app/globals.css` |

## Çalıştırma

```bash
npm install
npm run dev
```

## Yayın

`main` dalına giren değişiklikler Vercel tarafından kendiliğinden yayımlanır.
