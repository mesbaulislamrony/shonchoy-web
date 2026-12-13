'use client';

import * as React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ColorPicker } from '@/components/ui/ColorPicker';
import { InputField } from '@/components/ui/InputField';
import { SwitchField } from '@/components/ui/SwitchField';
import { Header } from '@/components/ui/Header';

const COLORS = ['#ef4444', '#f97316', '#6b7280', '#0ea5e9', '#059669'];


export function EditWalletContent() {
  const [selectedColor, setSelectedColor] = React.useState(0);
    const [principal, setPrincipal] = React.useState(false);
    const toggleClasses = principal
      ? 'relative h-7 w-12 rounded-full bg-emerald-700'
      : 'relative h-7 w-12 rounded-full bg-slate-300';
    const knobClasses = principal
      ? 'absolute left-1 top-1 size-5 translate-x-5 rounded-full bg-white'
      : 'absolute left-1 top-1 size-5 rounded-full bg-white';

  return (
    <>
      <Header title="ওয়ালেট সম্পাদনা" subtitle="নাম, নম্বর, রঙ আর প্রধান ওয়ালেট বদলাতে পারবেন" backHref="/wallets" />

      <div className="-mt-12 mx-5">
        <Card>
          <div className="flex flex-col gap-3">
            <InputField label="ওয়ালেটের নাম" type="text" name="name" placeholder="যেমন: আমার বিকাশ" />
            <InputField label="অ্যাকাউন্ট নম্বর" type="tel" name="accountNumber" placeholder="০১XXXXXXXXX" />
            <InputField label="শুরুর ব্যালেন্স (ঐচ্ছিক)" type="text" name="balance" placeholder="০ টাকা" />
            <div className="text-xs font-normal text-slate-600">
              শুধু ওয়ালেট বানানোর সময় দেওয়া যায়। পরে বদলাতে চাইলে জমা, উত্তোলন বা ট্রান্সফার করতে হবে
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-sm font-normal text-slate-600">ওয়ালেটের রঙ (তালিকায় আলাদা করে চেনার জন্য)</div>
              <ColorPicker colors={COLORS} defaultIndex={selectedColor} />
            </div>
          </div>
        </Card>

        <Card className="mt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">প্রধান ওয়ালেট হিসেবে সেট করুন</span>
            <SwitchField checked={principal} onChange={setPrincipal} label="প্রধান ওয়ালেট হিসেবে সেট করুন" />
          </div>
        </Card>
        
        <div className="mt-4">
          <Button type="button">
            পরিবর্তন সংরক্ষণ করুন
          </Button>
        </div>

        <div className="mt-4">
          <button
            type="button"
            className="w-full rounded-xl bg-red-700 px-4 py-3 text-center text-white font-semibold transition-colors hover:bg-red-600">
            ওয়ালেট মুছুন
          </button>
        </div>

      </div>
    </>
  );
}
