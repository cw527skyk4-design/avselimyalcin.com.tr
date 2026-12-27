import type { Metadata } from 'next';
import { MediationPage } from '@/components/pages';
import { TEXTS } from '@/content/site';

export const metadata: Metadata = { title: 'Arabuluculuk', description: TEXTS.tr.mediation.lede };

export default function Page() {
  return <MediationPage />;
}
