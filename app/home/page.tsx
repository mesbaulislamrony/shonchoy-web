import type { Metadata } from 'next';
import { HomeContent } from './home-content';
import AppLayout from '../app-layout';

export const metadata: Metadata = {
  title: 'হোম — সঞ্চয়',
};

export default function HomePage() {
  return (
    <AppLayout>
      <HomeContent />
    </AppLayout>
  );
}
