import type { Metadata } from 'next';
import { NoticePage } from '@/components/pages';

export const metadata: Metadata = { title: 'Aydınlatma Metni' };

export default function Page() {
  return <NoticePage />;
}
