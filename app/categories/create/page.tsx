import AppLayout from '../../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { AddCategoryContent } from '@/app/categories/create/add-category-content';

export const metadata: Metadata = {
  title: 'নতুন বিষয় যোগ করুন — সঞ্চয়',
};

export default function AddCategoryPage() {
  return (
    <AppLayout>
      <Header title="নতুন বিষয় যোগ করুন" subtitle="ধরন, নাম আর রঙ দিয়ে নতুন বিষয় বানান" backHref={ROUTES.categories} />
      <section className="-mt-4 px-2">
        <AddCategoryContent />
      </section>
    </AppLayout>
  );
}
