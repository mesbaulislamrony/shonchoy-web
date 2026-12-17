import AppLayout from '../../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { AddBokeyaContent } from './add-bokeya-content';

export const metadata: Metadata = {
  title: 'নতুন বকেয়া যোগ করুন — সঞ্চয়',
};

export default function AddBokeyaPage() {
  return (
    <AppLayout>
      <Header title="নতুন বকেয়া যোগ করুন" subtitle="কার কাছে কত পাবেন, কাকে কত দেবেন" backHref="/bokeya" />
      <section className="-mt-4 px-2">
        <AddBokeyaContent />
      </section>
    </AppLayout>
  );
}
