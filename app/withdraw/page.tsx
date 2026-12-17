import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { WithdrawContent } from './withdraw-content';
import { Header } from '@/components/ui/Header';

export const metadata: Metadata = {
  title: 'টাকা তুলুন — সঞ্চয়',
};

export default function WithdrawPage() {
  return (
    <AppLayout>
      <Header title="টাকা তুলুন" subtitle="ওয়ালেট থেকে টাকা উত্তোলন করুন" backHref="/home" />
      <section className="-mt-4 px-2">
        <WithdrawContent />
      </section>
    </AppLayout>
  );
}
