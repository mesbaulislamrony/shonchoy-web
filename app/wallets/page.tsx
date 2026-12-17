import type { Metadata } from 'next';
import { WalletsContent } from './wallets-content';
import { Header } from '@/components/ui/Header';
import AppLayout from '../app-layout';

export const metadata: Metadata = {
  title: 'ওয়ালেট — সঞ্চয়',
};

export default function WalletsPage() {
  return (
    <AppLayout>
      <Header title="আমার ওয়ালেট" subtitle="৬৩,৪৫০ টাকা" />
      <section className="-mt-4 px-2">
        <WalletsContent />
      </section>
    </AppLayout>
  );
}
