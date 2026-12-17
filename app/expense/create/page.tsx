import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { AddExpenseContent } from '@/app/expense/create/add-expense-content';
import AppLayout from '@/app/app-layout';

export const metadata: Metadata = {
  title: 'খরচ যোগ করুন — সঞ্চয়',
};

export default function AddExpensePage() {
  return (
    <AppLayout>
      <Header title="খরচ যোগ করুন" subtitle="কত টাকা, কোন বিষয়ে খরচ করলেন লিখে রাখুন" backHref={ROUTES.expense} />
      <section className="-mt-4 px-2">
        <AddExpenseContent />
      </section>
    </AppLayout>
  );
}
