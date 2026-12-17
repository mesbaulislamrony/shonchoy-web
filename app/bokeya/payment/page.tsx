import AppLayout from '../../app-layout';
import type { Metadata } from 'next';
import { PaymentContent } from './payment-content';
import { Header } from '@/components/ui/Header';

export const metadata: Metadata = {
  title: 'টাকা পরিশোধ করুন — সঞ্চয়',
};

export default function RecordPaymentPage() {
  return (
    <AppLayout>
      <Header title="টাকা পরিশোধ করুন" subtitle="কার কাছে কত পাবেন, কাকে কত দেবেন" backHref="/bokeya" />
      <section className="-mt-4 px-2">
        <PaymentContent />
      </section>
    </AppLayout>
  );
}
