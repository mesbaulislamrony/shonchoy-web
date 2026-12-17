import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { MonthlyBudgetContent } from '@/app/budget/budget-content';

export const metadata: Metadata = {
  title: 'মাসিক বাজেট — সঞ্চয়',
};

export default function MonthlyBudgetPage() {
  return (
    <AppLayout>
      <Header title="মাসিক বাজেট" subtitle="প্রতি মাসে কত টাকা খরচ করবেন ঠিক করুন" backHref="/profile" />
      <section className="-mt-4 px-2">
        <MonthlyBudgetContent />
      </section>
    </AppLayout>
  );
}
