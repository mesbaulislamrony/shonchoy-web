import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { BokeyaContent } from './bokeya-content';

export const metadata: Metadata = {
  title: 'বকেয়া হিসাব — সঞ্চয়',
};

export default function BokeyaPage() {
  return (
    <AppLayout>
      <Header title="বকেয়া হিসাব" subtitle="কার কাছে কত পাবেন, কাকে কত দেবেন" backHref="/profile" />
      <section className="-mt-4 px-2">
        <BokeyaContent />
      </section>
    </AppLayout>
  );
}
