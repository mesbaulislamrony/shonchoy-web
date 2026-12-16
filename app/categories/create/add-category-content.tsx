'use client';

import { ROUTES } from '@/lib/routes';
import * as React from 'react';
import { Header } from '@/components/ui/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InputField } from '@/components/ui/InputField';
import { ColorPicker } from '@/components/ui/ColorPicker';

const TYPE_TABS = ['খরচ', 'আয়'];
const COLORS = ['bg-emerald-700', 'bg-emerald-100', 'bg-red-600', 'bg-slate-300'];

export function AddCategoryContent() {
  const [selectedType, setSelectedType] = React.useState(0);
  const [selectedColor] = React.useState(2);

  return (
    <>
      <Header title="নতুন বিষয় যোগ করুন" subtitle="ধরন, নাম আর রঙ দিয়ে নতুন বিষয় বানান" backHref={ROUTES.categories} />
      <div className="-mt-4 mx-4">
        <Card>
          <div className="mb-2 mt-4">বিষয়ের ধরন</div>
          <div className="flex gap-3 rounded-xl bg-slate-100 p-1">
            {TYPE_TABS.map((t, i) => (
              <button key={t} type="button" onClick={() => setSelectedType(i)} className={`flex h-12 flex-1 items-center justify-center rounded-xl font-semibold ${i === selectedType ? 'bg-emerald-700 text-white' : 'text-slate-600'}`}>
                {t}
              </button>
            ))}
          </div>

          <InputField className="mt-4" label="বিষয়ের নাম" placeholder="যেমন: ঘর ভাড়া" />
          <InputField className="mt-4" label="মাসিক সীমা (ঐচ্ছিক)" placeholder="০ টাকা" />
          <div className="mb-2 mt-4">বিষয়ের রঙ</div>
          <ColorPicker colors={COLORS} defaultIndex={selectedColor} />
        </Card>

        <Button type="submit">বিষয় যোগ করুন</Button>
      </div>
    </>
  );
}
