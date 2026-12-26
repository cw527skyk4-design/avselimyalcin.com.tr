import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages';

export const metadata: Metadata = { title: 'İletişim' };

export default function Page() {
  return <ContactPage />;
}
