import type { Metadata } from 'next';
import { ROUTES } from '@/lib/routes';
import Link from 'next/link';
import { ProfileContent } from './profile-content';
import { Header } from '@/components/ui/Header';
import AppLayout from '../app-layout';
import { ChevronRight, Pencil } from 'lucide-react';

export const metadata: Metadata = {
  title: 'প্রোফাইল — সঞ্চয়',
};

export default function ProfilePage() {
  return (
    <AppLayout>
      <header className="rounded-b-xl bg-emerald-700 px-4 pb-24 pt-4 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-2xl font-semibold text-emerald-700">র</div>
          <div className="flex-1">
            <div className="text-lg font-semibold">রাফি আহমেদ</div>
            <div className="text-xs">rafi@example.com</div>
          </div>
          <Link href={ROUTES.profileEdit} aria-label="প্রোফাইল সম্পাদনা" className="flex size-12 items-center justify-center rounded-xl bg-white text-emerald-700">
            <Pencil />
          </Link>
        </div>
      </header>
      <section className="-mt-4 px-2">
        <ProfileContent />
      </section>
    </AppLayout>
  );
}
