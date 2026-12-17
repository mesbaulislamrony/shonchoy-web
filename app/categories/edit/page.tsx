import AppLayout from '../../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { EditCategoryContent } from '@/app/categories/edit/edit-category-content';

export const metadata: Metadata = {
  title: 'বিষয় সম্পাদনা — সঞ্চয়',
};

export default function EditCategoryPage() {
  return (
    <AppLayout>
      <Header title="বিষয় সম্পাদনা" subtitle="ধরন, নাম আর রঙ দিয়ে বিষয় সম্পাদনা" backHref={ROUTES.categories} />
      <section className="-mt-4 px-2">
        <EditCategoryContent />
      </section>
    </AppLayout>
  );
}
