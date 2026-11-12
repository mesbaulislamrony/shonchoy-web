import AppLayout from '../../app-layout';
import type { Metadata } from 'next';
import { AddBokeyaContent } from './add-bokeya-content';

export const metadata: Metadata = {
  title: 'নতুন বকেয়া যোগ করুন — সঞ্চয়',
};

export default function AddBokeyaPage() {
  return (
    <AppLayout>
      <AddBokeyaContent />
    </AppLayout>
  );
}
