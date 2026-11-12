import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { WalletTransferContent } from '@/app/transfer/transfer-content';

export const metadata: Metadata = {
  title: 'ওয়ালেট ট্রান্সফার — সঞ্চয়',
};

export default function TransferPage() {
  return (
    <AppLayout>
      <WalletTransferContent />
    </AppLayout>
  );
}
