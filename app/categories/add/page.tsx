import type { Metadata } from "next";
import { AddCategoryContent } from "@/app/categories/add/add-category-content";

export const metadata: Metadata = {
  title: "নতুন বিষয় যোগ করুন — সঞ্চয়",
};

export default function AddCategoryPage() {
  return <AddCategoryContent />;
}
