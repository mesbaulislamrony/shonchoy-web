import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { BokeyaContent } from './bokeya-content';

export const metadata: Metadata = {
  title: 'বকেয়া হিসাব — সঞ্চয়',
};

export default function BokeyaPage() {
  return (
    <AppLayout>
      <BokeyaContent />
    </AppLayout>
  );
}
