import type { Metadata } from 'next';
import { EditWalletContent } from './edit-wallet-content';
import { Header } from '@/components/ui/Header';
import AppLayout from '../../app-layout';

export const metadata: Metadata = {
  title: 'ওয়ালেট সম্পাদনা — সঞ্চয়',
};

export default function EditWalletPage() {
  return (
    <AppLayout>
      <Header title="ওয়ালেট সম্পাদনা" subtitle="নাম, নম্বর, রঙ আর প্রধান ওয়ালেট বদলাতে পারবেন" backHref="/wallets" />
      <section className="-mt-4 px-2">
        <EditWalletContent />
      </section>
    </AppLayout>
  );
}
