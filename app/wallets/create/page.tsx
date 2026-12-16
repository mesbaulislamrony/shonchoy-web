import type { Metadata } from 'next';
import { AddWalletContent } from './add-wallet-content';
import AppLayout from '../../app-layout';

export const metadata: Metadata = {
  title: 'নতুন ওয়ালেট যোগ করুন — সঞ্চয়',
};

export default function AddWalletPage() {
  return (
    <AppLayout>
      <AddWalletContent />
    </AppLayout>
  );
}
