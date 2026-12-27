import type { Metadata } from 'next';
import { NoticePage } from '@/components/pages';
import { TEXTS } from '@/content/site';

export const metadata: Metadata = { title: 'Aydınlatma Metni', description: TEXTS.tr.notice.lede };

export default function Page() {
  return <NoticePage />;
}
