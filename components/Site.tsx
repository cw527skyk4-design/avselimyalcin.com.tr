'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { TEXTS, type Lang, type Texts } from '@/content/site';

type Mode = 'light' | 'dark';

interface SiteState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  mode: Mode;
  setMode: (mode: Mode) => void;
  t: Texts;
}

const LANG_KEY = 'sy.lang';
const PAGES = ['ozgecmis', 'arabuluculuk', 'avukatlik', 'iletisim'];

const SiteContext = createContext<SiteState | null>(null);

export function useSite(): SiteState {
  const state = useContext(SiteContext);
  if (!state) throw new Error('useSite, SiteProvider içinde kullanılmalıdır.');
  return state;
}

// Kapı numarası ("No:27-29 D:10") ve "E-posta" gibi parçalar satır sonunda ikiye bölünmez.
export function NoSplit({ children }: { children: string }) {
  return children.split(/(No:\S+ D:\d+|[Ee]-posta\p{L}*)/u).map((part, i) => (i % 2 ? <span key={i} className="nowrap">{part}</span> : part));
}

export default function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('tr');
  const [mode, setMode] = useState<Mode>('light');
  const pathname = usePathname();
  const router = useRouter();

  // Dil seçimi yalnızca ziyaretçi seçim yaptığında, kendi tarayıcısında saklanır.
  useEffect(() => {
    try {
      if (localStorage.getItem(LANG_KEY) === 'en') setLangState('en');
    } catch {}
  }, []);

  function setLang(next: Lang) {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {}
  }

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang === 'en') delete document.documentElement.dataset.ceviri;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  // Önceki adres biçimiyle (#/iletisim gibi) gelenleri ilgili sayfaya götürür.
  useEffect(() => {
    const page = window.location.hash.match(/^#\/([a-z-]+)/)?.[1];
    if (page && PAGES.includes(page)) router.replace(`/${page}/`);
  }, [router]);

  // Ekranın altında kalan bölümler, sıraları gelince belirir. Ekranda görünen hiçbir şey gizlenmez.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove('wait');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );
    document.querySelectorAll('.reveal').forEach((el) => {
      if (el.getBoundingClientRect().top >= window.innerHeight) el.classList.add('wait');
      if (el.classList.contains('wait')) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname, lang]);

  return (
    <SiteContext.Provider value={{ lang, setLang, mode, setMode, t: TEXTS[lang] }}>
      {children}
    </SiteContext.Provider>
  );
}
