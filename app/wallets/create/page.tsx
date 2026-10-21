import type { Metadata } from "next";
import { AddWalletContent } from "./add-wallet-content";

export const metadata: Metadata = {
  title: "নতুন ওয়ালেট যোগ করুন — সঞ্চয়",
};

export default function AddWalletPage() {
  return <AddWalletContent />;
}