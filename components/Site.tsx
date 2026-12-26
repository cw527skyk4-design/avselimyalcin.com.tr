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
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  // Önceki adres biçimiyle (#/iletisim gibi) gelenleri ilgili sayfaya götürür.
  useEffect(() => {
    const page = window.location.hash.match(/^#\/([a-z-]+)/)?.[1];
    if (page && PAGES.includes(page)) router.replace(`/${page}/`);
  }, [router]);

  // Bölümler ekrana girdikçe belirir.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, lang]);

  return (
    <SiteContext.Provider value={{ lang, setLang, mode, setMode, t: TEXTS[lang] }}>
      {children}
    </SiteContext.Provider>
  );
}
