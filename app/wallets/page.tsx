import type { Metadata } from "next";
import { WalletsContent } from "./wallets-content";

export const metadata: Metadata = {
  title: "ওয়ালেট — সঞ্চয়",
};

export default function WalletsPage() {
  return <WalletsContent />;
}