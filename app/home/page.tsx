import type { Metadata } from "next";
import { HomeContent } from "./home-content";

export const metadata: Metadata = {
  title: "হোম — সঞ্চয়",
};

export default function HomePage() {
  return <HomeContent />;
}