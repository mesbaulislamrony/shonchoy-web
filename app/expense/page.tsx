import type { Metadata } from 'next';
import { ExpensesContent } from '@/app/expense/expenses-content';
import AppLayout from "../app-layout";

export const metadata: Metadata = {
  title: 'খরচ — সঞ্চয়',
};

export default function ExpensesPage() {
  return (
    <AppLayout>
      <ExpensesContent />
    </AppLayout>
  );
}
