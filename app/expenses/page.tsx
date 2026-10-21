import type { Metadata } from "next";
import { ExpensesContent } from "@/app/expenses/expenses-content";

export const metadata: Metadata = {
  title: "খরচ — সঞ্চয়",
};

export default function ExpensesPage() {
  return <ExpensesContent />;
}
