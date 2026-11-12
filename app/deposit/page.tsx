import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { DepositContent } from './deposit-content';

export const metadata: Metadata = {
  title: 'টাকা জমা দিন — সঞ্চয়',
};

export default function DepositPage() {
  return (
    <AppLayout>
      <DepositContent />
    </AppLayout>
  );
}
