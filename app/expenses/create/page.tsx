import type { Metadata } from "next";
import { AddExpenseContent } from "@/app/expenses/create/add-expense-content";

export const metadata: Metadata = {
  title: "খরচ যোগ করুন — সঞ্চয়",
};

export default function AddExpensePage() {
  return <AddExpenseContent />;
}
