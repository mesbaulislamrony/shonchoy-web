import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { EditProfileContent } from './edit-profile-content';
import { ROUTES } from '@/lib/routes';
import AppLayout from '../../app-layout';

export const metadata: Metadata = {
  title: 'প্রোফাইল সম্পাদনা — সঞ্চয়',
};

export default function EditProfilePage() {
  return (
    <AppLayout>
      <Header title="প্রোফাইল সম্পাদনা" subtitle="নাম, ছবি আর ভাষা বদলাতে পারবেন" backHref={ROUTES.profile} />
      <section className="-mt-4 px-2">
        <EditProfileContent />
      </section>
    </AppLayout>
  );
}
