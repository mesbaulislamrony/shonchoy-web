import type { Metadata } from 'next';
import { AddWalletContent } from './add-wallet-content';
import { Header } from '@/components/ui/Header';
import AppLayout from '../../app-layout';

export const metadata: Metadata = {
  title: 'নতুন ওয়ালেট যোগ করুন — সঞ্চয়',
};

export default function AddWalletPage() {
  return (
    <AppLayout>
      <Header title="নতুন ওয়ালেট যোগ করুন" subtitle="ওয়ালেটের নাম ও নম্বর দিয়ে যুক্ত করুন" backHref="/wallets" />
      <section className="-mt-4 px-2">
        <AddWalletContent />
      </section>
    </AppLayout>
  );
}
