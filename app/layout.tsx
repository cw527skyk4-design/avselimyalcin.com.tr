import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteProvider from '@/components/Site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { yazilar } from '@/lib/yazilar';

// Yazı tipleri derleme sırasında siteye eklenir; ziyaretçi başka sunucuya bağlanmaz.
const serif = Fraunces({ subsets: ['latin', 'latin-ext'], axes: ['opsz'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });
const sans = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://avselimyalcin.com.tr'),
  title: { default: 'Av. Selim Yalçın', template: '%s · Av. Selim Yalçın' },
  alternates: { canonical: './' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const articles = yazilar().length > 0;
  return (
    <html lang="tr" data-mode="light" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <SiteProvider>
          <Header articles={articles} />
          <main>{children}</main>
          <Footer articles={articles} />
        </SiteProvider>
      </body>
    </html>
  );
}
