import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { CategoriesContent } from '@/app/categories/categories-content';

export const metadata: Metadata = {
  title: 'খরচের বিষয় — সঞ্চয়',
};

export default function CategoriesPage() {
  return (
    <AppLayout>
      <Header title="খরচের বিষয়" subtitle="খরচ বা আয় যোগ করার সময় এই বিষয়গুলো বেছে নেওয়া যাবে" backHref="/profile" />
      <section className="-mt-4 px-2">
        <CategoriesContent />
      </section>
    </AppLayout>
  );
}
