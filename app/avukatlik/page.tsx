import type { Metadata } from 'next';
import { LawPage } from '@/components/pages';

export const metadata: Metadata = { title: 'Avukatlık' };

export default function Page() {
  return <LawPage />;
}
