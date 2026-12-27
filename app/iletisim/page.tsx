import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages';
import { CONTACT } from '@/content/site';

export const metadata: Metadata = { title: 'İletişim', description: `Av. Selim Yalçın, ${CONTACT.address.tr.replace('\n', ', ')}` };

export default function Page() {
  return <ContactPage />;
}
