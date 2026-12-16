'use client';

import * as React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ColorPicker } from '@/components/ui/ColorPicker';
import { InputField } from '@/components/ui/InputField';
import { SwitchField } from '@/components/ui/SwitchField';
import { Header } from '@/components/ui/Header';

const COLORS = ['bg-red-500', 'bg-orange-500', 'bg-slate-500', 'bg-sky-500', 'bg-emerald-600'];

export function EditWalletContent() {
  const [selectedColor] = React.useState(0);
  const [principal, setPrincipal] = React.useState(false);

  return (
    <>
      <Header title="ওয়ালেট সম্পাদনা" subtitle="নাম, নম্বর, রঙ আর প্রধান ওয়ালেট বদলাতে পারবেন" backHref="/wallets" />

      <div className="-mt-12 mx-5">
        <Card>
          <div className="flex flex-col gap-3">
            <InputField label="ওয়ালেটের নাম" type="text" name="name" placeholder="যেমন: আমার বিকাশ" />
            <InputField label="অ্যাকাউন্ট নম্বর" type="tel" name="accountNumber" placeholder="০১XXXXXXXXX" />
            <InputField label="শুরুর ব্যালেন্স (ঐচ্ছিক)" type="text" name="balance" placeholder="০ টাকা" />
            <div className="text-xs">শুধু ওয়ালেট বানানোর সময় দেওয়া যায়। পরে বদলাতে চাইলে জমা, উত্তোলন বা ট্রান্সফার করতে হবে</div>
            <ColorPicker label="ওয়ালেটের রঙ (তালিকায় আলাদা করে চেনার জন্য)" colors={COLORS} defaultIndex={selectedColor} />
          </div>
        </Card>

        <Card className="mt-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold">প্রধান ওয়ালেট হিসেবে সেট করুন</span>
            <SwitchField checked={principal} onChange={setPrincipal} label="প্রধান ওয়ালেট হিসেবে সেট করুন" />
          </div>
        </Card>

        <Button type="button">পরিবর্তন সংরক্ষণ করুন</Button>

        <Button variant="danger" type="button">
          ওয়ালেট মুছুন
        </Button>
      </div>
    </>
  );
}
