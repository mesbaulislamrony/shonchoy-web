'use client';

import { Header } from '@/components/ui/Header';
import { ROUTES } from '@/lib/routes';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InputField } from '@/components/ui/InputField';

export function EditProfileContent() {
  return (
    <>
      <Header title="প্রোফাইল সম্পাদনা" subtitle="নাম, ছবি আর ভাষা বদলাতে পারবেন" backHref={ROUTES.profile} />
      <div className="-mt-4 mx-4">
        <Card>
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl font-semibold text-emerald-700">র</div>
          </div>

          <InputField className="mt-4" label="নাম" placeholder="রাফি আহমেদ" />
          <InputField className="mt-4" label="ইমেইল" placeholder="rafi@example.com" />
          <InputField className="mt-4" label="ছবি (ঐচ্ছিক)" placeholder="https://example.com/photo.jpg" />
        </Card>

        <Button type="submit">পরিবর্তন সংরক্ষণ করুন</Button>
      </div>
    </>
  );
}
