import type { MetadataRoute } from 'next';
import { yazilar } from '@/lib/yazilar';

const SITE = 'https://avselimyalcin.com.tr';

export default function sitemap(): MetadataRoute.Sitemap {
  const onayli = yazilar().filter((yazi) => yazi.onayli);
  const sayfalar = ['/', '/ozgecmis/', '/arabuluculuk/', '/avukatlik/', '/iletisim/', ...(onayli.length ? ['/yazilar/'] : [])];
  return [
    ...sayfalar.map((adres) => ({ url: SITE + adres })),
    ...onayli.map((yazi) => ({ url: `${SITE}/yazilar/${yazi.slug}/`, lastModified: yazi.kontrol })),
  ];
}
