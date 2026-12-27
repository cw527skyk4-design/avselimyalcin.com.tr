import type { Metadata } from 'next';
import { HomePage } from '@/components/pages';
import { TEXTS } from '@/content/site';

export const metadata: Metadata = { description: TEXTS.tr.home.lede };

export default function Page() {
  return <HomePage />;
}
