import type { Metadata } from "next";
import { ExpensesContent } from "@/app/expense/expenses-content";

export const metadata: Metadata = {
  title: "খরচ — সঞ্চয়",
};

export default function ExpensesPage() {
  return <ExpensesContent />;
}
