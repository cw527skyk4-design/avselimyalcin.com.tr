import type { Metadata } from 'next';
import { CVPage } from '@/components/pages';

export const metadata: Metadata = { title: 'Özgeçmiş' };

export default function Page() {
  return <CVPage />;
}
