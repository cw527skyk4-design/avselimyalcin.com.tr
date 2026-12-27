import type { Metadata } from 'next';
import { CVPage } from '@/components/pages';
import { TEXTS } from '@/content/site';

export const metadata: Metadata = { title: 'Hakkında', description: TEXTS.tr.cv.about[0] };

export default function Page() {
  return <CVPage />;
}
