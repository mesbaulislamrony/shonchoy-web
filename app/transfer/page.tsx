import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { WalletTransferContent } from '@/app/transfer/transfer-content';

export const metadata: Metadata = {
  title: 'ওয়ালেট ট্রান্সফার — সঞ্চয়',
};

export default function TransferPage() {
  return (
    <AppLayout>
      <Header title="ওয়ালেট ট্রান্সফার" subtitle="এক ওয়ালেট থেকে অন্য ওয়ালেটে টাকা সরান" backHref="/home" />
      <section className="-mt-4 px-2">
        <WalletTransferContent />
      </section>
    </AppLayout>
  );
}
