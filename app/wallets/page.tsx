import type { Metadata } from 'next';
import { WalletsContent } from './wallets-content';
import AppLayout from '../app-layout';

export const metadata: Metadata = {
  title: 'ওয়ালেট — সঞ্চয়',
};

export default function WalletsPage() {
  return (
    <AppLayout>
      <WalletsContent />
    </AppLayout>
  );
}
