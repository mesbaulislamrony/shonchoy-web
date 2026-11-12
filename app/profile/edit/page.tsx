import type { Metadata } from 'next';
import { EditProfileContent } from './edit-profile-content';
import AppLayout from '../../app-layout';

export const metadata: Metadata = {
  title: 'প্রোফাইল সম্পাদনা — সঞ্চয়',
};

export default function EditProfilePage() {
  return (
    <AppLayout>
      <EditProfileContent />
    </AppLayout>
  );
}
