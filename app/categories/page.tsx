import type { Metadata } from "next";
import { CategoriesContent } from "@/app/categories/categories-content";

export const metadata: Metadata = {
  title: "খরচের বিষয় — সঞ্চয়",
};

export default function CategoriesPage() {
  return <CategoriesContent />;
}
