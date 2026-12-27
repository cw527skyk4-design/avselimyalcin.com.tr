import type { Metadata } from 'next';
import { NotFoundPage } from '@/components/pages';
import { TEXTS } from '@/content/site';

export const metadata: Metadata = { title: TEXTS.tr.notFound[0], alternates: { canonical: null } };

export default function NotFound() {
  return <NotFoundPage />;
}
