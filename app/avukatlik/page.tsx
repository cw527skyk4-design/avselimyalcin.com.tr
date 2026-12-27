import type { Metadata } from 'next';
import { LawPage } from '@/components/pages';
import { TEXTS } from '@/content/site';

export const metadata: Metadata = { title: 'Avukatlık', description: TEXTS.tr.law.lede };

export default function Page() {
  return <LawPage />;
}
