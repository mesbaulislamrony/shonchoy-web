import AppLayout from '../../app-layout';
import type { Metadata } from 'next';
import { AddCategoryContent } from '@/app/categories/create/add-category-content';

export const metadata: Metadata = {
  title: 'নতুন বিষয় যোগ করুন — সঞ্চয়',
};

export default function AddCategoryPage() {
  return (
    <AppLayout>
      <AddCategoryContent />
    </AppLayout>
  );
}
