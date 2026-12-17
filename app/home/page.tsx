import type { Metadata } from 'next';
import { HomeContent } from './home-content';
import { Header } from '@/components/ui/Header';
import AppLayout from '../app-layout';

export const metadata: Metadata = {
  title: 'হোম — সঞ্চয়',
};

export default function HomePage() {
  return (
    <AppLayout>
      <Header title="মোট ব্যালেন্স" subtitle="৬৩,৪৫০ টাকা" />
      <section className="-mt-4 px-2">
        <HomeContent />
      </section>
    </AppLayout>
  );
}
