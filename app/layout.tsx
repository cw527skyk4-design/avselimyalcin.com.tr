import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteProvider from '@/components/Site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { yazilar } from '@/lib/yazilar';

// Yazı tipleri derleme sırasında siteye eklenir; ziyaretçi başka sunucuya bağlanmaz.
// Yedek yazı tipleri globals.css dosyasının başındadır (Next'in otomatik yedeği başlıkları fazla geniş çiziyordu).
const serif = Fraunces({ subsets: ['latin', 'latin-ext'], axes: ['opsz'], style: ['normal', 'italic'], variable: '--font-serif', display: 'swap', adjustFontFallback: false });
const sans = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap', adjustFontFallback: false });
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono', display: 'swap', adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL('https://avselimyalcin.com.tr'),
  title: { default: 'Av. Selim Yalçın', template: '%s · Av. Selim Yalçın' },
  alternates: { canonical: './' },
  // Telefonlar kanun numaralarını ve tarihleri telefon numarası sanıp bağlantıya çevirmesin diye.
  formatDetection: { telephone: false, date: false, address: false, email: false },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const articles = yazilar().length > 0;
  return (
    <html lang="tr" data-mode="light" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        {/* İngilizceyi seçmiş ziyaretçi için: sayfa çevrilene kadar beklenir (globals.css, data-ceviri). */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('sy.lang')==='en')document.documentElement.dataset.ceviri=''}catch(e){}" }} />
        <SiteProvider>
          <Header articles={articles} />
          <main>{children}</main>
          <Footer articles={articles} />
        </SiteProvider>
      </body>
    </html>
  );
}
