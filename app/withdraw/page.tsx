import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { WithdrawContent } from './withdraw-content';

export const metadata: Metadata = {
  title: 'টাকা তুলুন — সঞ্চয়',
};

export default function WithdrawPage() {
  return (
    <AppLayout>
      <WithdrawContent />
    </AppLayout>
  );
}
