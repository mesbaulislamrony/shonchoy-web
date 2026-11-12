import AppLayout from '../app-layout';
import type { Metadata } from 'next';
import { MonthlyBudgetContent } from '@/app/budget/budget-content';

export const metadata: Metadata = {
  title: 'মাসিক বাজেট — সঞ্চয়',
};

export default function MonthlyBudgetPage() {
  return (
    <AppLayout>
      <MonthlyBudgetContent />
    </AppLayout>
  );
}
