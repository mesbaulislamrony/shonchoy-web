import type { Metadata } from 'next';
import { Header } from '@/components/ui/Header';
import { ExpensesContent } from '@/app/expense/expenses-content';
import AppLayout from '../app-layout';

export const metadata: Metadata = {
  title: 'খরচ — সঞ্চয়',
};

export default function ExpensesPage() {
  return (
    <AppLayout>
      <Header title="মোট খরচ" subtitle="১৮,৫৪০ টাকা" />
      <section className="-mt-4 px-2">
        <ExpensesContent />
      </section>
    </AppLayout>
  );
}
