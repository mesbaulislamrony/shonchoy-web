import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { DepositContent } from './deposit-content';

export const metadata: Metadata = {
  title: 'টাকা জমা দিন — সঞ্চয়',
};

export default function DepositPage() {
  return (
    <AppLayout>
      <Header title="টাকা জমা দিন" subtitle="ওয়ালেটে টাকা যোগ করুন" backHref="/home" />
      <section className="-mt-4 px-2">
        <DepositContent />
      </section>
    </AppLayout>
  );
}
