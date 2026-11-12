import AppLayout from '../../app-layout';
import type { Metadata } from 'next';
import { PaymentContent } from './payment-content';

export const metadata: Metadata = {
  title: 'টাকা পরিশোধ করুন — সঞ্চয়',
};

export default function RecordPaymentPage() {
  return (
    <AppLayout>
      <PaymentContent />
    </AppLayout>
  );
}
