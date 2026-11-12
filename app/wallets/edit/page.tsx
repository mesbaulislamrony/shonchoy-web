import type { Metadata } from "next";
import { EditWalletContent } from "./edit-wallet-content";
import AppLayout from '../../app-layout';

export const metadata: Metadata = {
  title: "ওয়ালেট সম্পাদনা — সঞ্চয়",
};

export default function EditWalletPage() {
  return (
    <AppLayout>
      <EditWalletContent />
    </AppLayout>
  );
}
