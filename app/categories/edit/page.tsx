import AppLayout from '../../app-layout';
import type { Metadata } from 'next';
import { EditCategoryContent } from './edit-category-content';

export const metadata: Metadata = {
  title: 'বিষয় সম্পাদনা — সঞ্চয়',
};

export default function EditCategoryPage() {
  return (
    <AppLayout>
      <EditCategoryContent />
    </AppLayout>
  );
}
