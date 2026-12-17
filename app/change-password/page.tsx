import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { ChangePasswordContent } from './change-password-content';

export const metadata: Metadata = {
  title: 'পাসওয়ার্ড পরিবর্তন — সঞ্চয়',
};

export default function ChangePasswordPage() {
  return (
    <AppLayout>
      <Header title="পাসওয়ার্ড পরিবর্তন" subtitle="নিরাপত্তার জন্য নতুন পাসওয়ার্ড বেছে নিন" backHref={ROUTES.profile} />
      <section className="-mt-4 px-2">
        <ChangePasswordContent />
      </section>
    </AppLayout>
  );
}
