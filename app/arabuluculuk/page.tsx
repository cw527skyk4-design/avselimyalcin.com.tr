import type { Metadata } from 'next';
import { MediationPage } from '@/components/pages';

export const metadata: Metadata = { title: 'Arabuluculuk' };

export default function Page() {
  return <MediationPage />;
}
