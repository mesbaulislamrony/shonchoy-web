import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { ChangePasswordContent } from './change-password-content';

export const metadata: Metadata = {
  title: 'পাসওয়ার্ড পরিবর্তন — সঞ্চয়',
};

export default function ChangePasswordPage() {
  return (
    <AppLayout>
      <ChangePasswordContent />
    </AppLayout>
  );
}
