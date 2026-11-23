'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/Card';
import { Field } from '@/components/ui/field';
import { Header } from '@/components/ui/Header';

const COLORS = [
  { name: 'pink', className: 'flex size-12 items-center justify-center rounded-full bg-pink-600' },
  { name: 'orange', className: 'flex size-12 items-center justify-center rounded-full bg-orange-600' },
  { name: 'violet', className: 'flex size-12 items-center justify-center rounded-full bg-violet-600' },
  { name: 'sky', className: 'flex size-12 items-center justify-center rounded-full bg-sky-600' },
  { name: 'emerald', className: 'flex size-12 items-center justify-center rounded-full bg-emerald-700' },
];

export function AddWalletContent() {
  const [selectedColor, setSelectedColor] = React.useState(COLORS[0].name);
  const [principal, setPrincipal] = React.useState(false);
  const toggleClasses = principal
    ? 'relative h-7 w-12 rounded-full bg-emerald-700'
    : 'relative h-7 w-12 rounded-full bg-slate-300';
  const knobClasses = principal
    ? 'absolute left-1 top-1 size-5 translate-x-5 rounded-full bg-white'
    : 'absolute left-1 top-1 size-5 rounded-full bg-white';

  return (
    <>
      <Header title="নতুন ওয়ালেট যোগ করুন" subtitle="ওয়ালেটের নাম ও নম্বর দিয়ে যুক্ত করুন" backHref="/wallets" />

      <div className="-mt-10 flex flex-col gap-4 px-4">
        <Card>
          <div className="flex flex-col gap-4">
            <Field label="ওয়ালেটের নাম" type="text" name="name" placeholder="যেমন: আমার বিকাশ" />
            <Field label="অ্যাকাউন্ট নম্বর" type="tel" name="accountNumber" placeholder="০১XXXXXXXXX" />
            <Field label="শুরুর ব্যালেন্স (ঐচ্ছিক)" type="text" name="balance" placeholder="০ টাকা" />
            <div className="text-xs font-normal text-slate-600">
              শুধু ওয়ালেট বানানোর সময় দেওয়া যায়। পরে বদলাতে চাইলে জমা, উত্তোলন বা ট্রান্সফার করতে হবে
            </div>

            <div className="flex flex-col gap-2">
              <div className="text-sm font-normal text-slate-600">ওয়ালেটের রঙ (তালিকায় আলাদা করে চেনার জন্য)</div>
              <div className="flex gap-3">
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    aria-label={color.name}
                    aria-pressed={selectedColor === color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={color.className}>
                    {selectedColor === color.name && (
                      <svg
                        aria-hidden="true"
                        className="size-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path d="m5 12 4 4L19 6" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-slate-900">প্রধান ওয়ালেট হিসেবে সেট করুন</span>
            <button
              type="button"
              role="switch"
              aria-label="প্রধান ওয়ালেট হিসেবে সেট করুন"
              aria-checked={principal}
              onClick={() => setPrincipal((value) => !value)}
              className={toggleClasses}>
              <span className={knobClasses} />
            </button>
          </div>
        </Card>

        <div className="pb-4">
          <Button type="button" size="lg">
            ওয়ালেট যোগ করুন
          </Button>
        </div>
      </div>
    </>
  );
}
