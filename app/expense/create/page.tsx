import type { Metadata } from "next";
import { AddExpenseContent } from "@/app/expense/create/add-expense-content";
import AppLayout from "@/app/app-layout";

export const metadata: Metadata = {
  title: "খরচ যোগ করুন — সঞ্চয়",
};

export default function AddExpensePage() {
  return (
    <AppLayout>
      <AddExpenseContent />
    </AppLayout>
  );
}
