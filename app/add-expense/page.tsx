import type { Metadata } from "next";
import { AddExpenseContent } from "@/app/expenses/add/add-expense-content";

export const metadata: Metadata = {
  title: "খরচ যোগ করুন — সঞ্চয়",
};

export default function AddExpenseAliasPage() {
  return <AddExpenseContent />;
}
